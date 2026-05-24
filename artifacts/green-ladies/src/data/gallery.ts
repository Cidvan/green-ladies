import galleryHealthCelebration from "@/assets/images/gallery-health-celebration.jpg";
import galleryRecognition from "@/assets/images/gallery-recognition-documents.jpg";
import galleryOutreachProgram from "@/assets/images/gallery-outreach-program.jpg";
import galleryZumba from "@/assets/images/gallery-zumba-community.jpg";
import galleryGreenLadiesTeam from "@/assets/images/gallery-green-ladies-team.jpg";
import galleryLivelihoodWorkshop from "@/assets/images/gallery-livelihood-workshop.jpg";
import galleryFamilySupport from "@/assets/images/gallery-family-support.jpg";
import galleryPartnerVisit from "@/assets/images/gallery-partner-visit.jpg";
import gallerySkillsTraining from "@/assets/images/gallery-skills-training.jpg";
import galleryAnniversary from "@/assets/images/gallery-anniversary-award.jpg";
import galleryHydroponicsSetup from "@/assets/images/gallery-hydroponics-setup.jpg";
import galleryHydroponicsHarvest from "@/assets/images/gallery-hydroponics-harvest.jpg";

export type GalleryImage = {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
};

const galleryImages: GalleryImage[] = [
  {
    id: "health-celebration",
    title: "Mother's Day Health and Wellness Celebration",
    category: "Health & Wellness",
    caption:
      "Members during a health and wellness activity for mothers and families.",
    src: galleryHealthCelebration,
  },
  {
    id: "recognition-documents",
    title: "Partnership and Recognition Activity",
    category: "Community Partnership",
    caption:
      "Representatives and partners gathered for documentation and recognition.",
    src: galleryRecognition,
  },
  {
    id: "outreach-program",
    title: "Green Ladies Outreach Program",
    category: "Outreach",
    caption:
      "An outreach activity with schools, families, and local beneficiaries.",
    src: galleryOutreachProgram,
  },
  {
    id: "zumba-community",
    title: "Monthly Zumba Community Activity",
    category: "Fitness & Wellness",
    caption:
      "Members and residents joining a Zumba session for health and community bonding.",
    src: galleryZumba,
  },
  {
    id: "green-ladies-team",
    title: "Green Ladies Officers and Members",
    category: "Organization",
    caption:
      "Members of the Green Ladies Organization gathered during a community event.",
    src: galleryGreenLadiesTeam,
  },
  {
    id: "livelihood-workshop",
    title: "Livelihood Craft Workshop",
    category: "Livelihood",
    caption:
      "Members learning and practicing hands-on craft skills as part of livelihood development.",
    src: galleryLivelihoodWorkshop,
  },
  {
    id: "family-support",
    title: "Community Support and Documentation",
    category: "Community Service",
    caption:
      "Representatives supporting residents and documenting community assistance.",
    src: galleryFamilySupport,
  },
  {
    id: "partner-visit",
    title: "Partner Visit and Appreciation",
    category: "Partnership",
    caption:
      "A visit with community partners showing appreciation and collaboration.",
    src: galleryPartnerVisit,
  },
  {
    id: "skills-training",
    title: "Skills Training Demonstration",
    category: "Training",
    caption:
      "A demonstration session where participants observe and learn livelihood-related skills.",
    src: gallerySkillsTraining,
  },
  {
    id: "anniversary-award",
    title: "Anniversary Recognition",
    category: "Recognition",
    caption:
      "Recognition and awarding during an anniversary celebration with Green Ladies members and guests.",
    src: galleryAnniversary,
  },
  {
    id: "hydroponics-setup",
    title: "Hydroponics Livelihood Setup",
    category: "Livelihood",
    caption:
      "Members preparing and learning about hydroponics as a sustainable livelihood activity.",
    src: galleryHydroponicsSetup,
  },
  {
    id: "hydroponics-harvest",
    title: "Hydroponics Harvest Activity",
    category: "Livelihood",
    caption:
      "Green Ladies members showing the results of a hydroponics activity with fresh produce.",
    src: galleryHydroponicsHarvest,
  },
];

export default galleryImages;
