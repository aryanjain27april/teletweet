variable "project_name" {
  type        = string
  default     = "teletweet-marketix"
  description = "Prefix used for naming all resources"
}

variable "aws_region" {
  type        = string
  default     = "ap-south-1"
  description = "Primary AWS Region"
}

variable "site_bucket_name" {
  type        = string
  description = "Globally-unique S3 bucket name for the static site."
}

variable "notification_email" {
  type        = string
  description = "Email address that receives demo/contact form leads (verified in SES)."
}

variable "ses_from_email" {
  type        = string
  description = "Verified 'From' address SES sends leads from. Often the same as notification_email."
}

variable "github_org" {
  type        = string
  description = "GitHub organisation or username that owns the repo (for OIDC trust)."
}

variable "github_repo" {
  type        = string
  description = "GitHub repository name (for OIDC trust)."
}

variable "allowed_origin" {
  type        = string
  description = "Origin allowed to call the form API. '*' falls back to the provisioned CloudFront HTTPS origin."
}

variable "lead_retention_days" {
  type        = number
  default     = 90
  description = "Number of days to retain submitted leads in the live DynamoDB table."

  validation {
    condition     = var.lead_retention_days >= 1
    error_message = "lead_retention_days must be at least 1."
  }
}

variable "form_rate_limit_per_minute" {
  type        = number
  default     = 20
  description = "Maximum form submissions per source IP in each one-minute window."

  validation {
    condition     = var.form_rate_limit_per_minute >= 1
    error_message = "form_rate_limit_per_minute must be at least 1."
  }
}

variable "price_class" {
  type        = string
  default     = "PriceClass_100"
  description = "CloudFront price class. PriceClass_100 = cheapest (US, Canada, Europe)."
}
