import { Briefcase, Building2, Headphones, Hotel, Plane, ShoppingBag } from "lucide-react";

export const careerPaths = [
  {
    title: "Cabin Crew",
    description: "Passenger service, safety and onboard hospitality.",
    Icon: Plane,
  },
  {
    title: "Airport Ground Staff",
    description: "Check-in, boarding, baggage and passenger assistance.",
    Icon: Briefcase,
  },
  {
    title: "Airport Operations",
    description: "Airport coordination and operational support.",
    Icon: Building2,
  },
  {
    title: "Hospitality",
    description: "Hotels, restaurants, tourism and guest services.",
    Icon: Hotel,
  },
  {
    title: "Retail",
    description: "Retail operations, sales and customer experience.",
    Icon: ShoppingBag,
  },
  {
    title: "Customer Service",
    description: "Customer-facing roles across aviation and hospitality.",
    Icon: Headphones,
  },
] as const;

export const facilities = [
  { title: "Wi-Fi Enabled Campus", description: "Connected campus for research and coursework." },
  { title: "Air-Conditioned Classrooms", description: "Comfortable learning environment all year." },
  { title: "LCD Projectors", description: "Visual teaching for procedures and demonstrations." },
  { title: "Audio-Visual Teaching Aids", description: "Concepts explained through visual learning." },
  { title: "Reference Library", description: "Aviation and hospitality reference material." },
  { title: "Student Desks", description: "Dedicated study space for every student." },
  { title: "Dedicated Placement Cell", description: "Interview guidance and placement assistance." },
  { title: "Airport Visits", description: "Exposure to real airport working environments." },
  { title: "Practical Exposure", description: "Hands-on sessions alongside classroom learning." },
  { title: "Flying Experience", description: "Experience the environment students train for." },
  { title: "Swimming Classes", description: "Water confidence sessions for cabin crew aspirants." },
] as const;

export const suitabilityPoints = [
  "Enjoy working with people",
  "Have strong communication skills",
  "Are interested in travel and aviation",
  "Want a customer-facing career",
  "Want to develop professional confidence",
  "Have completed or are pursuing 10+2",
  "Want practical industry-oriented training",
] as const;
