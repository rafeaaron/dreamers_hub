import { supabase } from "@/lib/supabase";

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
};

// Table and access rules: supabase/migrations.
export async function fetchProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from("projects")
    .select("slug, title, description, tags, href")
    .order("sort_order")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}
