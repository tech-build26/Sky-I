import { skyISite } from "@/config/site";

export const contactHref = "/contact/";
export const contactEnquiryHref = "/contact/#contact";
export const contactPrivacyHref = "/contact/#enquiry-privacy";

// General offices confirmed by Ishe, 1 October; rechecked against the official
// contact page on 29 October. Reception recipient confirmed 13 October.
// Ishe updated eMalahleni's telephone and added Midrand's cellphone, 2 November.
export const skyIContactPage = {
  title: "Contact Sky I | Discuss Your Site & Find Our Offices",
  description: "Start a conversation about industrial drone inspection or window washing. Contact the shared Sky I and Skyriders team in Midrand and eMalahleni.",
  heroImage: { src: "/images/hero-bg.jpg", alt: "" },
  offices: [
    { id: "midrand", name: "Midrand", region: "Gauteng", role: "Head office", address: skyISite.address, phone: skyISite.phone, cellphone: skyISite.cellphone, mapQuery: "Skyriders Access Specialists, 44 Monte Carlo Crescent, Kyalami Business Park, South Africa" },
    { id: "emalahleni", name: "eMalahleni", region: "Mpumalanga", role: "Regional office", address: skyISite.regionalOffice.address, phone: skyISite.regionalOffice.phone, cellphone: "", mapQuery: "Shop 2 & 6, Corridor Hill, 24 Langa Crescent, eMalahleni, South Africa" },
  ],
  questions: [
    { question: "What should I include in my enquiry?", answer: "Start with the site location, the asset or building and the question you need answered. Add access restrictions, operating conditions and preferred timing where known. Share only site information you are authorised to disclose." },
    { question: "Can I discuss both drone inspection and rope access?", answer: "Yes. Sky I and Skyriders share this contact team. Describe the work you have in mind so the relevant team can discuss the scope with you." },
    { question: "Can I visit an office?", answer: "Please call the office before travelling to arrange your visit. Use the office selector below for its address, telephone number and map." },
    { question: "Can you assess a site outside these two locations?", answer: "Include your site location in the enquiry. Coverage, travel, access and suitability are discussed for the proposed work before scheduling." },
  ],
} as const;

export const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const officeMapHref = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
export const officeDirectionsHref = (query: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
export const officeEmbedHref = (query: string) => `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=m&z=16&output=embed`;
