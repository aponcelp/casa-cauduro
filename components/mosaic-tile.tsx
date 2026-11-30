"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function MosaicTile({
  href,
  name,
  tag,
  images,
}: {
  href: string;
  name: string;
  tag?: string;
  images: string[];
}) {
  const [i, setI] = useState(0);
  const [showB, setShowB] = useState(false);

  useEffect(() => {
    if (images.length < 2) return;
    const id = window.setInterval(() => {
      setI((prev) => (prev + 1) % images.length);
      setShowB((s) => !s);
    }, 2800);
    return () => window.clearInterval(id);
  }, [images.length]);

  const a = images[i % images.length];
  const b = images[(i + 1) % images.length];

  return (
    <Link className="r-cat" href={href}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "var(--paper-2)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('${a}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: showB ? 0 : 1,
            transition: "opacity 1.6s ease",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('${b}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: showB ? 1 : 0,
            transition: "opacity 1.6s ease",
          }}
        />
      </div>
      <div className="r-cl">
        {tag ? <span>{tag}</span> : null}
        <b>{name}</b>
      </div>
    </Link>
  );
}
