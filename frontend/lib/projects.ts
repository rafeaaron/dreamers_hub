// The backend owns all database access. Keep the full `process.env.NEXT_PUBLIC_*`
// name so Next.js can inline it at build time.
const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

// Thrown at build time too, so a deploy without the setting fails instead of
// publishing a page that cannot load its projects.
if (!apiUrl) {
  throw new Error("Missing NEXT_PUBLIC_API_URL. See .env.example.");
}

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
};

export async function fetchProjects(): Promise<Project[]> {
  const response = await fetch(`${apiUrl}/projects`);
  if (!response.ok) throw new Error(`GET /projects answered ${response.status}`);
  return response.json();
}
