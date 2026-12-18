import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import { Lightbox } from "../ui/Lightbox";
import { useReveal } from "../../hooks/useReveal";
import { GALLERY, GALLERY_FILTERS, type GalleryCategory } from "../../data/gallery";

type Filter = "All" | GalleryCategory;
const FILTERS: Filter[] = ["All", ...GALLERY_FILTERS];

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  const [filter, setFilter] = useState<Filter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter)),
    [filter],
  );

  return (
    <Section id="gallery" bg="cream">
      <div ref={ref}>
        <SectionHeading
          eyebrow="Media"
          title="Our Creative Moments"
          subtitle="Real photographs from our sessions, camps, workshops and celebrations — straight from our centre pages."
        />

        {/* Filters */}
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Gallery filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`h-10 rounded-full px-5 text-sm font-bold transition ${
                filter === f
                  ? "bg-ink text-white shadow-soft"
                  : "bg-white text-ink-muted hover:bg-pink-soft hover:text-ink"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry */}
        <div className="masonry mt-10" role="list">
          {items.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              role="listitem"
              data-reveal
              className="masonry-item group relative block w-full overflow-hidden rounded-2xl bg-white shadow-soft"
              onClick={() => setLightboxIndex(i)}
              aria-label={`Open image: ${item.caption}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="img-blur w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/60 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-left text-xs font-bold text-white">{item.caption}</span>
                <Expand className="h-4 w-4 text-white" aria-hidden="true" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox
        items={items}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </Section>
  );
}
