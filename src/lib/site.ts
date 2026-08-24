export const site = {
  name: "TeleTweet MarketiX",
  legalName: "TeleTweet MarketiX Pvt Ltd",
  tagline: "Bulk SMS, WhatsApp Business API & Voice Solutions",
  description:
    "India's enterprise communication platform. Scale with the official WhatsApp Business API, Bulk SMS, RCS, Voice, OTP and Email — trusted by 1,000+ businesses.",
  url: "https://teletweet.com",
  phonePrimary: "+91 78290 03235",
  phoneSecondary: "+91 96207 81630",
  landline: "080-40954303",
  email: "sales@teletweet.com",
  whatsappNumber: "917829003235", // Digits only, for wa.me links
  address: {
    line1: "101, Ananthnagar Main Road, Electronic City Phase 2",
    line2: "Bengaluru 560 100, Karnataka, India",
  },
  // Set at build time from Terraform outputs, or fallback to empty string if not set
  formEndpoint: process.env.NEXT_PUBLIC_FROM_ENDPOINT ?? "",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
