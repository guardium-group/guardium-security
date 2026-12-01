// One-off: turn the framed 1640x924 cover graphics in public/images into clean photos for the homepage.
// The covers have white side gutters, a red band along the bottom and a round "G" badge; the photo
// itself sits at roughly x 246-1394, y 0-838. Crops below stay inside that box and skip the badge
// where that doesn't cut through a person. Run: node scripts/prepare-home-images.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "public/images";
const OUT = "public/images/home";

/** extract: { left, top, width, height } in source pixels; omit to keep the whole image. */
const jobs = [
  // Team in front of the patrol SUV; badge sits outside the photo.
  { out: "hero-team.webp", src: "security-guards-cover-img.png", extract: { left: 250, top: 0, width: 1140, height: 834 } },
  // Tighter crop on the two right-hand guards.
  { out: "static-guards.webp", src: "security-guards-cover-img.png", extract: { left: 560, top: 100, width: 830, height: 734 } },
  // Fleet: drop the top band that holds the badge.
  { out: "mobile-patrol.webp", src: "mobile-patrol-cover-img.png", extract: { left: 250, top: 150, width: 1140, height: 684 } },
  // Badge overlaps the right-hand guard; cropping it would cut him in half, so it stays.
  { out: "event-team.webp", src: "event-security-cover-img.png", extract: { left: 250, top: 0, width: 1140, height: 834 } },
  // Badge sits beside the left guard's head; cropping it would cut his shoulder, so it stays.
  { out: "fire-watch.webp", src: "watches-fire-cover-img.png", extract: { left: 250, top: 0, width: 1140, height: 834 } },
  // Subject is on the right; trimming the left edge removes the badge.
  { out: "private-protection.webp", src: "private-protection-cover-img-1.png", extract: { left: 400, top: 0, width: 990, height: 834 } },
  // Square event photo with a rounded top-right corner: crop the corner away.
  { out: "event-staff.webp", src: "event-security.webp", extract: { left: 0, top: 60, width: 540, height: 540 } },
  // Brand collage has no frame.
  { out: "brand-collage.webp", src: "guardium-security-blog-cover.png" },
  // The patrol SUV photo that was wrongly used as the header logo.
  { out: "patrol-suv.webp", src: "security_logo.png" },
];

await mkdir(OUT, { recursive: true });
for (const j of jobs) {
  let img = sharp(`${SRC}/${j.src}`);
  if (j.extract) img = img.extract(j.extract);
  const info = await img.webp({ quality: 80 }).toFile(`${OUT}/${j.out}`);
  console.log(`${j.out}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}
