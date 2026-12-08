import { useEffect, useState } from "react";
import { sanityFetch } from "../lib/sanity";

// All shows, soonest first. Past shows are filtered out below, in the
// visitor's own time zone, so a show stays listed through its whole day.
const QUERY = `*[_type == "show"] | order(date asc) {
  _id, city, date, ticketUrl
}`;

// Today's date as "YYYY-MM-DD" in the visitor's time zone.
function todayString() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

// "2026-10-17" -> "OCT 17". T12:00 stops the date shifting a day in US time zones.
function formatDate(dateString) {
  const d = new Date(`${dateString}T12:00:00`);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase();
}

export default function Shows() {
  const [shows, setShows] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "error" | "ready"

  useEffect(() => {
    const controller = new AbortController();
    sanityFetch(QUERY, controller.signal)
      .then((result) => {
        setShows(result);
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
  if (status === "error") return <p>Couldn't load dates right now.</p>;

  const today = todayString();
  const upcoming = shows.filter((show) => show.date >= today);

  if (upcoming.length === 0) {
    return <p className="tour-empty">No dates right now. Check back soon.</p>;
  }

  return (
    <ul className="tour-list">
      {upcoming.map((show) => (
        <li key={show._id}>
          <a href={show.ticketUrl} target="_blank" rel="noopener noreferrer">
            {show.city} · {formatDate(show.date)}
          </a>
        </li>
      ))}
    </ul>
  );
}