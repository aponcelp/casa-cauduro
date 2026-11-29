type Slide = { src: string; alt?: string };

export function HeroCycle({
  images,
  className = "cyc",
}: {
  images: (string | Slide)[];
  className?: string;
}) {
  return (
    <div className={className}>
      {images.map((item, i) => {
        const src = typeof item === "string" ? item : item.src;
        const alt = typeof item === "string" ? "" : (item.alt ?? "");
        return (
          <div
            key={`${src}-${i}`}
            className="phr art"
            role="img"
            aria-label={alt || undefined}
          >
            <b style={{ backgroundImage: `url('${src}')` }} />
          </div>
        );
      })}
    </div>
  );
}
