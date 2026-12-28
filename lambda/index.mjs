// Demo/contact form handler for API Gateway (HTTP API, payload v2).
// Stores each lead in DynamoDB and emails it via SES.
// AWS SDK V3 is provided by the nodejs22.x Lambda runtime, so no bundling is needed.

import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

const REGION = process.env.AWS_REGION;
const TABLE = process.env.LEADS_TABLE;
const RATE_LIMIT_TABLE = process.env.RATE_LIMIT_TABLE;
const LEAD_RETENTION_DAYS = Number(process.env.LEAD_RETENTION_DAYS ?? "90");
const FORM_RATE_LIMIT_PER_MINUTE = Number(process.env.FORM_RATE_LIMIT_PER_MINUTE ?? "20");
const FROM = process.env.SES_FROM_EMAIL;
const TO = process.env.NOTIFICATION_EMAIL;

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({ region: REGION }));
const ses = new SESv2Client({ region: REGION });

const SERVICES = new Set([
  "WhatsApp Business API",
  "RCS Business Messaging",
  "Bulk SMS",
  "OTP Service",
  "Voice Call",
  "Missed Call Alert",
  "Email Marketing"
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function response(statusCode, body, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      ...extraHeaders
    },
    body: JSON.stringify(body)
  };
}

function clean(value, max) {
  return String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

async function consumeRateLimit(sourceIp) {
  const now = Date.now();
  const windowId = Math.floor(now / 60_000);
  const expiresAt = Math.floor(now / 1000) + 120;

  try {
    await ddb.send(new UpdateCommand({
      TableName: RATE_LIMIT_TABLE,
      Key: { pk: `${sourceIp}#${windowId}` },
      UpdateExpression: "SET #count = if_not_exists(#count, :zero) + :one, #expiresAt = if_not_exists(#expiresAt, :expires)",
      ConditionExpression: "attribute_not_exists(#count) OR #count < :limit",
      ExpressionAttributeNames: {
        "#count": "requestCount",
        "#expiresAt": "expiresAt"
      },
      ExpressionAttributeValues: {
        ":zero": 0,
        ":one": 1,
        ":limit": FORM_RATE_LIMIT_PER_MINUTE,
        ":expires": expiresAt
      }
    }));
    return true;
  } catch (err) {
    if (err?.name === "ConditionalCheckFailedException") return false;
    throw err;
  }
}

export const handler = async (event) => {
  // CORS preflight.
  if (event.requestContext?.http?.method === "OPTIONS") {
    return response(204, {});
  }

  let payload;
  try {
    payload = JSON.parse(event.body ?? "{}");
  } catch {
    return response(400, { error: "Invalid JSON body." });
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return response(400, { error: "Invalid request body." });
  }

  // Quietly accept honeypot submissions without storing or emailing them.
  if (clean(payload.companyWebsite, 200)) {
    return response(200, { ok: true });
  }

  const sourceIp = event.requestContext?.http?.sourceIp ?? "unknown";
  try {
    const allowed = await consumeRateLimit(sourceIp);
    if (!allowed) {
      const secondsToWindowReset = 60 - Math.floor((Date.now() / 1000) % 60);
      return response(429, { error: "Too many submissions. Please try again shortly." }, {
        "Retry-After": String(secondsToWindowReset)
      });
    }
  } catch (err) {
    console.error("Rate limit check failed", err);
    return response(500, { error: "Could not process your request." });
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 160);
  const phone = clean(payload.phone, 40);
  const service = clean(payload.service, 60);

  const errors = [];
  if (name.length < 2) errors.push("name");
  if (!EMAIL_RE.test(email)) errors.push("email");
  if (phone.replace(/\D/g, "").length < 7) errors.push("phone");
  if (!SERVICES.has(service)) errors.push("service");
  if (errors.length) {
    return response(422, { error: "Validation failed", fields: errors });
  }

  const lead = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name,
    email,
    phone,
    service,
    sourceIp,
    expiresAt: Math.floor(Date.now() / 1000) + LEAD_RETENTION_DAYS * 86400,
    userAgent: event.headers?.["user-agent"] ?? "unknown"
  };

  try {
    await ddb.send(new PutCommand({ TableName: TABLE, Item: lead }));
  } catch (err) {
    console.error("DynamoDB put failed", err);
    return response(500, { error: "Could not save your request." });
  }

  try {
    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: FROM,
        Destination: {ToAddresses: [TO]},
        ReplyToAddresses: [email],
        Content: {
          Simple: {
            Subject: {Data: `New demo request: ${service} - ${name}`},
            Body: {
              Text: {
                Data: [
                  "New lead from the TeleTweet website:",
                  "",
                  `Name: ${name}`,
                  `Email: ${email}`,
                  `Phone: ${phone}`,
                  `Service: ${service}`,
                  `Time: ${lead.createdAt}`,
                  `IP: ${lead.sourceIp}`,
                  `Lead ID: ${lead.id}`
                ].join("\n"),
              },
            },
          },
        },
      }),
    );
  } catch (err) {
    // Lead is already stored; don't fail the user if only email fails.
    console.error("SES send failed", err);
  }

  return response(200, { ok: true, id: lead.id });
};
