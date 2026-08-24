# --------------------------------------------------------------------------- 
# Form backend: API Gateway (HTTP API) -> Lambda -> DynamoDB + SES. 
# ---------------------------------------------------------------------------

data "archive_file" "lambda" {
  type        = "zip"
  source_dir = "${path.module}/../lambda"
  output_path = "${path.module}/build/form-handler.zip"
  excludes = ["package.json"]
}

# IAM Role for Lambda
data "aws_iam_policy_document" "lambda_assume" {
  statement {
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "lambda" {
  name               = "${var.project_name}-form-lambda"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

data "aws_iam_policy_document" "lambda_permissions" {
  statement {
    sid = "Logs"

    actions = [
      "logs:CreateLogGroup",
      "logs:CreateLogStream",
      "logs:PutLogEvents"
    ]

    resources = ["arn:aws:logs:*:*:*"]
  }

  statement {
    sid = "DynamoWrite"

    actions   = ["dynamodb:PutItem"]
    resources = [aws_dynamodb_table.leads.arn]
  }

  statement {
    sid = "SendEmail"

    actions   = ["ses:SendEmail"]
    resources = ["*"]
  }
}

resource "aws_iam_role_policy" "lambda" {
  name   = "${var.project_name}-form-lambda-policy"
  role   = aws_iam_role.lambda.id
  policy = data.aws_iam_policy_document.lambda_permissions.json
}

# Lambda function
resource "aws_cloudwatch_log_group" "lambda" {
  name              = "/aws/lambda/${var.project_name}-form-handler"
  retention_in_days = 14
}

resource "aws_lambda_function" "form" {
  function_name = "${var.project_name}-form-handler"
  role          = aws_iam_role.lambda.arn
  runtime       = "nodejs20.x"
  handler       = "index.handler"

  filename         = data.archive_file.lambda.output_path
  source_code_hash = data.archive_file.lambda.output_base64sha256

  timeout     = 10
  memory_size = 256

  environment {
    variables = {
      LEADS_TABLE        = aws_dynamodb_table.leads.name
      SES_FROM_EMAIL     = var.ses_from_email
      NOTIFICATION_EMAIL = var.notification_email
      ALLOWED_ORIGIN     = var.allowed_origin
    }
  }

  depends_on = [aws_cloudwatch_log_group.lambda]
}

# API Gateway (HTTP API)
resource "aws_apigatewayv2_api" "form" {
  name          = "${var.project_name}-form-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = [var.allowed_origin]
    allow_methods = ["POST", "OPTIONS"]
    allow_headers = ["content-type"]
    max_age       = 300
  }
}

resource "aws_apigatewayv2_integration" "form" {
  api_id                 = aws_apigatewayv2_api.form.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.form.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "submit" {
  api_id    = aws_apigatewayv2_api.form.id
  route_key = "POST /submit"
  target    = "integrations/${aws_apigatewayv2_integration.form.id}"
}

resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.form.id
  name        = "$default"
  auto_deploy = true

  default_route_settings {
    throttling_burst_limit = 20
    throttling_rate_limit  = 10
  }
}

resource "aws_lambda_permission" "apigw" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.form.function_name
  principal     = "apigateway.amazonaws.com"

  source_arn = "${aws_apigatewayv2_api.form.execution_arn}/*/*"
}