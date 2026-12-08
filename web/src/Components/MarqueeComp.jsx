import { useEffect, useState } from "react";

const PROJECT_ID = import.meta.env.VITE_SANITY_PROJECT_ID;
const DATASET = import.meta.env.VITE_SANITY_DATASET || "production";
const QUERY = `*[_type == "siteSettings"][0]{ filmPhotos[]{ alt, "url": asset->url } }`;
const URL = `https://${PROJECT_ID}.apicdn.sanity.io/v2025-01-01/data/query/${DATASET}?query=${encodeURIComponent(QUERY)}`;

const MarqueeComp = () => {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch(URL)
      .then((res) => res.json())
      .then((data) => setPhotos(data.result?.filmPhotos ?? []))
      .catch((err) => console.error(err));
  }, []);

  if (photos.length === 0) return 'Coming Soon'; // nothing uploaded yet

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {[...photos, ...photos].map((photo, i) => (
          <img
            key={i}
            src={`${photo.url}?h=600&auto=format`}
            alt={i < photos.length ? photo.alt || "" : ""}
            aria-hidden={i >= photos.length}
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
};

export default MarqueeComp;