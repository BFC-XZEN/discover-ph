import Image from "next/image";
import type { ImageAsset } from "@/data/site-content";

type CreditedImageProps = {
  image: ImageAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
  objectPosition?: string;
  kenBurns?: boolean;
  quality?: number;
  fillParent?: boolean;
};

export function CreditedImage({
  image,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  objectPosition = "center",
  kenBurns = false,
  quality = 85,
  fillParent = false,
}: CreditedImageProps) {
  const fillsParent =
    fillParent || className.split(/\s+/).includes("absolute");

  return (
    <div
      className={`overflow-hidden ${
        fillParent ? "absolute inset-0 z-0" : fillsParent ? "z-0" : "relative"
      } ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        className={`object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.06] ${
          kenBurns ? "hero-kenburns" : ""
        }`}
        style={{ objectPosition }}
      />
    </div>
  );
}
