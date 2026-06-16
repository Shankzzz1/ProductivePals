const COLORS = [
  "#4F46E5",
  "#059669",
  "#DC2626",
  "#F59E0B",
  "#0891B2",
  "#7C3AED"
];

export function initials(name) {
  return name
    .split(" ")
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function randomColor() {
  return COLORS[
    Math.floor(Math.random() * COLORS.length)
  ];
}