export type Category = "internship" | "fulltime" | "parttime" | "hackathon" | "event";

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  category: Category;
  location: string;
  salary: string;
  deadline: string;
  description: string;
  eligibility: string;
  applyLink: string;
  remote: boolean;
  paid: boolean;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  interests: string[];
  savedOpportunities: string[];
}

export const CATEGORY_LABELS: Record<Category, string> = {
  internship: "Internship",
  fulltime: "Full-time",
  parttime: "Part-time",
  hackathon: "Hackathon",
  event: "Event",
};

export const CATEGORY_ICONS: Record<Category, { name: string; family: string }> = {
  internship: { name: "school", family: "Ionicons" },
  fulltime: { name: "briefcase", family: "Ionicons" },
  parttime: { name: "time", family: "Ionicons" },
  hackathon: { name: "code-slash", family: "Ionicons" },
  event: { name: "calendar", family: "Ionicons" },
};
