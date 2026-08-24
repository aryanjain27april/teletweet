output "cloudfront_url" {
  description = "Public HTTPS URL of the site."
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}

output "cloudfront_distribution_id" {
  description = "Set as the CLOUDFRONT_DISTRIBUTION_ID GitHub Actions variable."
  value       = aws_cloudfront_distribution.site.id
}

output "site_bucket_name" {
  description = "S3 bucket name. Set as the S3_BUCKET GitHub Actions variable."
  value       = aws_s3_bucket.site.bucket
}

output "api_endpoint" {
  description = "Form POST endpoint. Set as NEXT_PUBLIC_FORM_ENDPOINT (append /submit)."
  value       = "${aws_apigatewayv2_api.form.api_endpoint}/submit"
}

output "github_actions_role_arn" {
  description = "Set as the AWS_ROLE_ARN GitHub Actions variable."
  value       = aws_iam_role.github_actions.arn
}

output "dynamodb_table_name" {
  description = "DynamoDB table holding form submissions."
  value       = aws_dynamodb_table.leads.name
}