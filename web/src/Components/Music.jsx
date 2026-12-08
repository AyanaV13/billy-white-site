import { useEffect, useState } from "react";
import { sanityFetch } from "../lib/sanity";

// Every release, newest first. "coverUrl" follows the image reference
// to its direct CDN link.
const QUERY = `*[_type == "release"] | order(releaseDate desc) {
  _id, title, kind, listenUrl, "coverUrl": cover.asset->url
}`;

function CoverGrid({ releases }) {
  return (
    <ul className="music-grid">
      {releases.map((release) => (
        <li key={release._id}>
          <a
            href={release.listenUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Listen to ${release.title}`}
          >
            {release.coverUrl ? (
              // 400px wide = sharp at the 200px display size on phones
              <img
                src={`${release.coverUrl}?w=400&h=400&fit=crop&auto=format`}
                alt={release.title}
                loading="lazy"
              />
            ) : (
              <span className="music-cover-missing">{release.title}</span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Music() {
  const [releases, setReleases] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "error" | "ready"

  useEffect(() => {
    const controller = new AbortController();
    sanityFetch(QUERY, controller.signal)
      .then((result) => {
        setReleases(result);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.error(err);
        setStatus("error");
      });
    return () => controller.abort();
  }, []);

  if (status === "loading") return <p>Loading…</p>;
  if (status === "error") return <p>Couldn't load music right now.</p>;

  const albums = releases.filter((r) => r.kind === "album");
  const singles = releases.filter((r) => r.kind === "single");

  return (
    <div className="music">
      {albums.length > 0 && (
        <>
          <h3 className="music-label">Albums</h3>
          <CoverGrid releases={albums} />
        </>
      )}
      {singles.length > 0 && (
        <>
          <h3 className="music-label">Singles</h3>
          <CoverGrid releases={singles} />
        </>
      )}
      {releases.length === 0 && <p>New music coming soon.</p>}
    </div>
  );
}