export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
};

// Static seed data for the hub. Replace or extend these entries as projects are posted.
export const projects: Project[] = [
  {
    slug: "placeholder-one",
    title: "Placeholder Project One",
    description:
      "A short summary of the design or product, what problem it solves, and where it stands today.",
    tags: ["Product design", "UI"],
    href: "#",
  },
  {
    slug: "placeholder-two",
    title: "Placeholder Project Two",
    description:
      "A short summary of the design or product, what problem it solves, and where it stands today.",
    tags: ["Prototype", "Mobile"],
    href: "#",
  },
  {
    slug: "placeholder-three",
    title: "Placeholder Project Three",
    description:
      "A short summary of the design or product, what problem it solves, and where it stands today.",
    tags: ["Web", "Case study"],
    href: "#",
  },
];
