import { BUSINESS } from "@/lib/constants";

// V1: enquiries are handed off to WhatsApp on the client — nothing is stored server-side.
// V2: this module can POST the same payload to a Node/Express enquiry API instead.

export function buildWhatsAppLink(message) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productEnquiryMessage(productName) {
  return `Hello Elegant Computers, I am interested in ${productName}. Please share the price and availability.`;
}

export function repairEnquiryMessage(serviceName) {
  return `Hello Elegant Computers, I need assistance with ${serviceName}. Please share more details.`;
}

export function customPCEnquiryMessage(buildName) {
  return buildName
    ? `Hello Elegant Computers, I am interested in building a custom PC — the ${buildName} configuration. Please contact me with more details.`
    : "Hello Elegant Computers, I am interested in building a custom PC. Please contact me with more details.";
}

export function cctvEnquiryMessage() {
  return "Hello Elegant Computers, I am interested in CCTV installation. Please share the details.";
}

export function contactFormMessage({ name, phone, category, message }) {
  return [
    `Hello Elegant Computers, I have an enquiry.`,
    ``,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Category: ${category}`,
    ``,
    `Message: ${message}`,
  ].join("\n");
}

export async function sendEnquiry(message) {
  // V1 opens WhatsApp; V2 will persist this to the backend instead.
  return buildWhatsAppLink(message);
}
