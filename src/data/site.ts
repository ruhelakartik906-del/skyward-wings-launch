export const site = {
  name: "Cloud Wing Aviation",
  tagline: "An Airhostess Academy",
  positioning: "Aviation & Hospitality Training Institute",
  description:
    "Cloud Wing Aviation is an aviation and hospitality training institute in Pilkhuwa (Hapur), Uttar Pradesh, offering industry-focused programs in cabin crew, airport management, hospitality and retail.",
  address: {
    lines: [
      "Green Park Colony, Pillar-131, NH-9",
      "Near Railway Station",
      "Pilkhuwa (Hapur)",
      "Uttar Pradesh – 245304",
    ],
    mapQuery: "Pilkhuwa, Hapur, Uttar Pradesh 245304",
  },
  phones: ["+91 99580 09868", "+91 99580 09860"],
  email: "contactus@cloudwingsaviation.com",
  officeHours: "09:00 AM – 06:00 PM",
  /** Change this single value to update every WhatsApp link on the site. */
  whatsappNumber: "919958009868",
  whatsappMessage:
    "Hello Cloud Wing Aviation, I would like to know more about your courses and admission process.",
} as const;

export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export const telLink = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Courses", to: "/courses" },
  { label: "Eligibility", to: "/eligibility" },
  { label: "Careers", to: "/careers" },
  { label: "Facilities", to: "/facilities" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

export const stats = [
  { value: 1000, suffix: "+", label: "Students Trained" },
  { value: 100, suffix: "%", label: "Job Assistance" },
  { value: 3, suffix: "", label: "Career Courses" },
  { value: 12, suffix: "+", label: "Facilities & Labs" },
] as const;
