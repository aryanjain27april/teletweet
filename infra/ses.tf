# Verify the sender and notification identities. AWS emails a verification
# link to each address - click it before the Lambda can send.
#
# New accounts stay in the SES sandbox (can only send to verified addresses)
# until you request production access in the SES console.

resource "aws_sesv2_email_identity" "from" {
  email_identity = var.ses_from_email
}

resource "aws_sesv2_email_identity" "notify" {
  count = var.notification_email == var.ses_from_email ? 0 : 1

  email_identity = var.notification_email
}