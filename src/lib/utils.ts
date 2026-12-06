export type ClassValue = string | number | null | undefined | false;

/** Minimal class-name joiner (keeps the project dependency-free). */
export function cn(...values: ClassValue[]): string {
  return values.filter((v) => typeof v === "string" && v.length > 0).join(" ");
}

/** Smooth in-page scrolling with header offset. */
export function scrollToId(id: string) {
  const target = document.getElementById(id.replace("#", ""));
  if (!target) return;
  const header = document.querySelector("header");
  const offset = (header?.offsetHeight ?? 0) + 12;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}
