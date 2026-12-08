"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchProjects, type Project } from "@/lib/projects";

export function Projects() {
  // null means the request is still in flight.
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchProjects()
      .then(setProjects)
      .catch((error) => {
        console.error("Could not load projects", error);
        setFailed(true);
      });
  }, []);

  const status = failed
    ? "Projects couldn't be loaded. Please refresh to try again."
    : projects === null
      ? "Loading projects…"
      : projects.length === 0
        ? "No projects posted yet."
        : null;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex flex-col gap-2">
          <p className="font-mono text-sm text-primary">/projects</p>
          <h2 id="projects-heading" className="text-3xl font-semibold tracking-tight">
            Projects from the hub
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Designs and products posted by dreamers, ready to explore.
          </p>
        </div>

        <p role="status" className="text-muted-foreground">
          {status}
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects?.map((project) => (
            <Card key={project.slug} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <CardTitle className="pt-2 text-xl">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="link" className="px-0" nativeButton={false} render={<Link href={project.href} />}>
                  View project
                  <ArrowUpRight className="size-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
