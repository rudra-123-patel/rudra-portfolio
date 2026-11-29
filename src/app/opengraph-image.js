import { OG_SIZE, renderPortfolioOgImage } from "@/lib/og";

export const alt = "Rudra Patel — Frontend Developer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderPortfolioOgImage();
}
