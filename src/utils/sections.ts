/*
 * The four things on the site. `courses` is the lecture-by-lecture material and
 * lives at /courses; `projects` is the finance and coding work and lives at
 * /projects. They used to share the second route, which is why the course pages
 * were labelled one thing and addressed as another.
 */
export type Section = "blogs" | "notes" | "courses" | "projects";

export function getSectionLabel(section: Section): string {
  return section;
}

export function getSectionTitle(section: Section): string {
  const label = getSectionLabel(section);
  return label.charAt(0).toUpperCase() + label.slice(1);
}
