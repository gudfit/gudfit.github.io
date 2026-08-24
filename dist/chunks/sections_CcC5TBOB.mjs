function getSectionLabel(section) {
  return section;
}
function getSectionTitle(section) {
  const label = getSectionLabel(section);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export { getSectionLabel as a, getSectionTitle as g };
