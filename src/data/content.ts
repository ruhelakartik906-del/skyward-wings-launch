import {
  Award,
  Briefcase,
  Building2,
  Headphones,
  Hotel,
  Package,
  Plane,
  Sparkles,
  Users,
} from "lucide-react";

export const careerPaths = [
  {
    title: "Cabin Crew",
    description: "Air hostess, flight steward and onboard passenger service roles.",
    Icon: Plane,
  },
  {
    title: "Airport Ground Staff",
    description: "Check-in, boarding, baggage and passenger assistance.",
    Icon: Briefcase,
  },
  {
    title: "Airport Operations",
    description: "Terminal coordination and airport operational support.",
    Icon: Building2,
  },
  {
    title: "Hospitality",
    description: "Hotels, guest relations and front office careers.",
    Icon: Hotel,
  },
  {
    title: "Cargo & Logistics",
    description: "Cargo documentation, warehouse and logistics coordination.",
    Icon: Package,
  },
  {
    title: "Customer Service",
    description: "Customer-facing roles across aviation and hospitality.",
    Icon: Headphones,
  },
] as const;

export const whyChoose = [
  "1000+ Successfully Trained Students",
  "100% Job Assistance",
  "Industry Experienced Trainers",
  "Airport Visits & Live Exposure",
  "Smart Digital Classrooms",
  "Personality Development",
  "English Communication Training",
  "Interview Preparation",
  "Swimming Classes",
  "Grooming Sessions",
  "Practical Training",
  "Fly in the Sky Experience",
  "Affordable Fees",
  "Modern Learning Environment",
] as const;

export const facilities = [
  { title: "Smart Digital Classrooms", description: "Modern digital teaching for every module." },
  { title: "Airport Visits", description: "Live exposure to real airport working environments." },
  { title: "Practical Training Sessions", description: "Hands-on practice alongside theory." },
  { title: "Aviation Grooming Lab", description: "Grooming, make-up and uniform presentation." },
  { title: "Communication Lab", description: "Spoken English and aviation communication drills." },
  { title: "Personality Development", description: "Confidence, posture and body language." },
  { title: "Swimming Classes", description: "Water confidence sessions for cabin crew aspirants." },
  { title: "Fly in the Sky Experience", description: "Experience flying before you start your career." },
  { title: "Mock Interviews", description: "Airline-style interview practice with feedback." },
  { title: "Group Discussions", description: "Structured GD practice for selection rounds." },
  { title: "Industry Workshops", description: "Sessions with aviation and hospitality professionals." },
  { title: "Career Counselling", description: "One-to-one guidance from admission to placement." },
] as const;

export const trainingProcess = [
  { step: "Step 1", title: "Admission & Career Counselling" },
  { step: "Step 2", title: "Professional Aviation Training" },
  { step: "Step 3", title: "Practical Sessions" },
  { step: "Step 4", title: "Airport Visit" },
  { step: "Step 5", title: "Personality & Grooming" },
  { step: "Step 6", title: "Interview Preparation" },
  { step: "Step 7", title: "100% Job Assistance" },
] as const;

export const achievements = [
  { title: "1000+ Students Trained", Icon: Users },
  { title: "100% Job Assistance", Icon: Award },
  { title: "3 Professional Career Courses", Icon: Plane },
  { title: "Experienced Faculty", Icon: Briefcase },
  { title: "Industry-Oriented Training", Icon: Building2 },
  { title: "Practical Learning", Icon: Sparkles },
] as const;

export const studentBenefits = [
  "Professional Grooming",
  "Spoken English",
  "Personality Development",
  "Interview Preparation",
  "Resume Building",
  "Practical Sessions",
  "Airport Exposure",
  "Placement Assistance",
  "Confidence Building",
  "Career Guidance",
] as const;

export const testimonials = [
  {
    quote:
      "CloudWings Aviation transformed my confidence and helped me prepare for airline interviews. The trainers and practical sessions were outstanding.",
    name: "Cabin Crew Student",
  },
  {
    quote:
      "The airport visit and grooming sessions gave me real industry exposure. Highly recommended!",
    name: "Ground Staff Student",
  },
  {
    quote:
      "The smart classes, experienced faculty and placement support made my learning journey excellent.",
    name: "Hospitality & Cargo Student",
  },
] as const;

export const faqs = [
  {
    q: "Who can apply?",
    a: "Students who have completed 10+2 (12th Pass) or graduation are eligible, depending on the course requirements.",
  },
  {
    q: "Do you provide placement assistance?",
    a: "Yes, we provide 100% Job Assistance to support students in securing opportunities after successful course completion.",
  },
  {
    q: "Do students get practical exposure?",
    a: "Absolutely! We organize airport visits, practical training sessions, smart classes, mock interviews and industry-oriented activities.",
  },
  {
    q: "What facilities are included?",
    a: "Students benefit from smart classrooms, personality development, grooming sessions, swimming classes, communication training and our exclusive Fly in the Sky experience.",
  },
] as const;

export const suitabilityPoints = [
  "Enjoy working with people",
  "Have strong communication skills",
  "Are interested in travel and aviation",
  "Want a customer-facing career",
  "Want to develop professional confidence",
  "Have completed 10+2 or graduation",
  "Want practical industry-oriented training",
] as const;
