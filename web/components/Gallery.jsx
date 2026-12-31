import PHOTOS from "@/data/patients.json";

// Photos of our own patients, shared with their permission. Nothing is shown until there are some.
export default function Gallery() {
  if (!PHOTOS.length) return null;
  const base = process.env.ASSET_BASE ?? "/";
  // Repeat a short list so the strip is always wider than the screen, then double it for a seamless loop.
  const half = Array.from({ length: Math.ceil(8 / PHOTOS.length) }, () => PHOTOS).flat();
  return (
    <div className="gallery">
      <h3>Patients Treated with <em>Care</em></h3>
      <div className="reel" tabIndex={0} role="region" aria-label="Photos of patients treated with care">
        <ul style={{ animationDuration: `${half.length * 5}s` }}>
          {[...half, ...half].map((p, i) => (
            <li key={i} aria-hidden={i >= PHOTOS.length || undefined}><img src={`${base}images/pasien/${p.file}`} alt={i < PHOTOS.length ? p.alt : ""} loading="lazy" /></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
