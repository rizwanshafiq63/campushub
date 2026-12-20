"use client";
import SearchText from "./SearchText";
import { useState } from "react";
import Link from "next/link";
import type data from "../courses.json";
export default function Search({ courses }: { courses: typeof data }) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const results = courses.filter(
    (c) =>
      (!area || area === c.area) &&
      (c.code + " " + c.title)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <input
        type="search"
        aria-label="Search courses"
        placeholder="Search by code or title"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <select
        aria-label="Subject"
        value={area}
        onChange={(e) => setArea(e.target.value)}
      >
        <option value="">All subjects</option>
        {Array.from(new Set(courses.map((c) => c.area))).map((a) => (
          <option key={a}>{a}</option>
        ))}
      </select>
      <p aria-live="polite">
        {results.length} {results.length === 1 ? "result" : "results"}
        {query && (
          <>
            {" "}
            for <SearchText text={query} />
          </>
        )}
      </p>
      <div className="grid">
        {results.map((c) => (
          <Link key={c.code} href={"/courses/" + c.code}>
            <small>
              {c.code} · {c.area}
            </small>
            <h3>{c.title} ↗</h3>
            {c.credits} credits
          </Link>
        ))}
      </div>
      {!results.length && (
        <button
          onClick={() => {
            setQuery("");
            setArea("");
          }}
        >
          Clear filters
        </button>
      )}
    </>
  );
}
