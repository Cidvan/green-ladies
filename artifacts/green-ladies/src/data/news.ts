export type NewsItem = {
  id: string;
  title: string;
  date: string;
  tag: string;
  description: string;
};

const newsItems: NewsItem[] = [
  {
    id: "monthly-zumba-first-sunday",
    title: "Movement that keeps members connected",
    date: "Every First Sunday",
    tag: "Health & Wellness",
    description:
      "The monthly Zumba gathering gives members a consistent space for wellness, discipline, and friendship.",
  },
  {
    id: "membership-open-women",
    title: "A simple path to becoming a member",
    date: "Membership Update",
    tag: "Membership",
    description:
      "Interested women may visit the barangay, coordinate with the Green Ladies president, and complete the membership form.",
  },
  {
    id: "livelihood-programs-women",
    title: "Skills that build confidence",
    date: "Program Feature",
    tag: "Livelihood",
    description:
      "Livelihood activities help members learn practical skills while strengthening independence and self-belief.",
  },
  {
    id: "message-of-empowerment",
    title: "Strength is part of the message",
    date: "Advocacy",
    tag: "Women Empowerment",
    description:
      "Green Ladies continues to show that women are capable of leading, serving, and standing strong in the community.",
  },
];

export default newsItems;
