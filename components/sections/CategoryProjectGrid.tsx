"use client";

import { getCategoryProjects } from "@/lib/categories";
import ProjectGrid from "@/components/sections/ProjectGrid";

interface CategoryProjectGridProps {
  slug: string;
}

/**
 * Client-side bridge for the category landing pages.
 *
 * A `ProjectRecord` carries its lucide `icon` as a React component, and a
 * function cannot be serialized across the server/client boundary. So the
 * server page passes only the slug and the records are resolved here, in the
 * client bundle, exactly as the homepage directory already does.
 */
export default function CategoryProjectGrid({
  slug,
}: CategoryProjectGridProps) {
  return <ProjectGrid projects={getCategoryProjects(slug)} />;
}
