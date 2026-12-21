import Image from "next/image";

/** Every project screenshot is captured at this size. */
export const SHOT = { width: 1600, height: 914 } as const;

/**
 * A screenshot in a plain browser window: three dots and a label in the bar.
 * The image is always shown whole (width 100%, height auto, fixed aspect
 * ratio), never cropped with object-fit. The bar stays left-to-right in both
 * languages, like a real window.
 */
export function BrowserFrame({
  label,
  image,
  sizes = "(min-width: 1440px) 1328px, calc(100vw - 36px)",
  className = "",
}: {
  /** Browser-bar text, e.g. "akazatravel.com". */
  label: string;
  image: { src: string; alt: string };
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[6px] border border-[#2c2c2c] bg-[#151515] shadow-[0_40px_120px_-40px_#000] min-[861px]:rounded-[10px] ${className}`.trim()}
    >
      <div
        dir="ltr"
        className="flex h-[26px] items-center gap-[7px] border-b border-[#2c2c2c] bg-[#121212] px-[14px] min-[861px]:h-9"
      >
        {[0, 1, 2].map((i) => (
          <i
            key={i}
            aria-hidden="true"
            className="h-[7px] w-[7px] rounded-full bg-[#333] min-[861px]:h-[10px] min-[861px]:w-[10px]"
          />
        ))}
        <span className="mx-auto truncate pe-10 font-mono text-[10px] font-medium text-[#8a8a85] min-[861px]:text-xs">
          {label}
        </span>
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={SHOT.width}
        height={SHOT.height}
        sizes={sizes}
        className="block aspect-[1600/914] h-auto w-full"
      />
    </div>
  );
}
