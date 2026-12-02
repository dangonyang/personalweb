export type Project = {
  title: string;
  description: string;
  url?: string;
};

// Edit these to change what shows on the page.
export const profile = {
  name: "Kaitlyn",
  tagline: "Welcome to my corner of the internet.",
  about:
    "Write a few sentences about yourself here: what you do, what you're into, what you're working on.",
  github: "https://github.com/",
};

export const projects: Project[] = [
  { title: "Project one", description: "A short description of something you've built." },
  { title: "Project two", description: "Another thing you're proud of." },
];
