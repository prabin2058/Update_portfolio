import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { CaseStudyImage } from "@/types";

interface CaseStudyGalleryProps {
  layout: "phone" | "desktop";
  images: CaseStudyImage[];
}

/** Opens the full-size screenshot in a new tab. */
function FullSizeLink({ image }: { image: CaseStudyImage }) {
  return (
    <a
      href={image.src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open full-size screenshot: ${image.caption}`}
      className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
    >
      <Maximize2 className="h-4 w-4" />
    </a>
  );
}

export function CaseStudyGallery({ layout, images }: CaseStudyGalleryProps) {
  if (layout === "phone") {
    // Mobile screens: phone-shaped frames side by side. Tall screenshots show their top part.
    return (
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {images.map((image) => (
          <figure key={image.src} className="group">
            <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem] border-[6px] border-slate-900 bg-slate-900 shadow-xl dark:border-slate-700">
              <FullSizeLink image={image} />
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 260px, 45vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-slate-600 dark:text-slate-400">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  // Desktop screens: browser-style frames; the first one is shown large.
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {images.map((image, index) => (
        <figure key={image.src} className={`group ${index === 0 ? "md:col-span-2" : ""}`}>
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-1.5 border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="relative">
              <FullSizeLink image={image} />
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes={index === 0 ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 768px) 540px, 100vw"}
                className="h-auto w-full"
              />
            </div>
          </div>
          <figcaption className="mt-3 text-sm text-slate-600 dark:text-slate-400">{image.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
