// Demo/contact form handler for API Gateway (HTTP API, payload v2).
// Stores each lead in DynamoDB and emails it via SES.
// AWS SDK V3 is provided by the nodejs20.x Lambda runtime - no bundling needed.

import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

const REGION = process.env.AWS_REGION;
const TABLE = process.env.LEADS_TABLE;
const FROM = process.env.SES_FROM_EMAIL;
const TO = process.env.NOTIFICATION_EMAIL;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? "*";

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

function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    },
    body: JSON.stringify(body)
  };
}

function clean(value, max) {
  return String(value ?? "").trim().slice(0, max);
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
    sourceIp: event.requestContext?.http?.sourceIp ?? "unknown",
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
