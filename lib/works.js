export const WORKS = Array.from({ length: 15 }, (_, i) => ({
  image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/work${i + 1}.png`,
  title: `Project ${i + 1}`,
  desc: "Web & software project",
}));
