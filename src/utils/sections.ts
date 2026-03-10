export type Section = "blogs" | "notes" | "projects";

export function getSectionLabel(section: Section): string {
  switch (section) {
    case "projects":
      return "tutorials";
    default:
      return section;
  }
}

export function getSectionTitle(section: Section): string {
  const label = getSectionLabel(section);
  return label.charAt(0).toUpperCase() + label.slice(1);
}
