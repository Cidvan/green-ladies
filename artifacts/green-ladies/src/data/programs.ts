import programHealth from "@/assets/images/program-health.jpg";
import programLivelihood from "@/assets/images/program-livelihood.jpg";
import programOutreach from "@/assets/images/program-outreach.jpg";
import programZumba from "@/assets/images/program-zumba.jpg";

export type Program = {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  image: string;
  impact: string[];
};

const programs: Program[] = [
  {
    id: "monthly-zumba",
    title: "Monthly Zumba",
    description:
      "A regular wellness activity that brings members together through movement, energy, and shared discipline.",
    date: "Every First Sunday of the Month",
    category: "Health & Wellness",
    image: programZumba,
    impact: [
      "Promotes physical health",
      "Keeps members active and consistent",
      "Builds stronger bonds among members",
    ],
  },
  {
    id: "livelihood-programs",
    title: "Livelihood Programs",
    description:
      "Hands-on learning activities that help women gain practical skills and confidence for everyday opportunities.",
    date: "Community-Based Activities",
    category: "Livelihood",
    image: programLivelihood,
    impact: [
      "Expands women’s knowledge",
      "Strengthens practical skills",
      "Encourages confidence through learning",
    ],
  },
  {
    id: "monthly-operation-lines",
    title: "Community Wellness Support",
    description:
      "Organized support efforts that connect care, service, and participation for women and families.",
    date: "Monthly Community Support",
    category: "Community Support",
    image: programHealth,
    impact: [
      "Supports women and families",
      "Encourages active service",
      "Strengthens the organization’s presence",
    ],
  },
  {
    id: "community-partnership",
    title: "Outreach and Partnerships",
    description:
      "Collaborative activities with barangay leaders, schools, and partners to extend the organization’s reach.",
    date: "As Scheduled",
    category: "Outreach",
    image: programOutreach,
    impact: [
      "Builds stronger community ties",
      "Encourages volunteer participation",
      "Helps reach more people",
    ],
  },
];

export default programs;
