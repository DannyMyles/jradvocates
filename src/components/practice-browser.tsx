"use client";

import Link from "next/link";
import { useState } from "react";
import { practiceAreas } from "@/content/practice-areas";
import { PracticeCard } from "./practice-card";

/** Every practice area as one card grid, in the firm's own order, with a search box. */
export function PracticeBrowser() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const items = q ? practiceAreas.filter((p) => p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)) : practiceAreas;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-line pb-5">
        <p className="text-stone">
          {q ? `${items.length} of ${practiceAreas.length} practice areas` : `${practiceAreas.length} practice areas`}
        </p>
        <div className="w-full sm:w-72">
          <label htmlFor="practice-search" className="sr-only">
            Search practice areas
          </label>
          <input
            id="practice-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search practice areas"
            className="input"
          />
        </div>
      </div>

      <div aria-live="polite">
        {items.length === 0 ? (
          <p className="mt-10 text-stone">
            Nothing matches “{query}”.{" "}
            <Link href="/contacts" className="link">
              Ask us directly
            </Link>{" "}
            and we will point you to the right person.
          </p>
        ) : (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <li key={p.slug}>
                <PracticeCard area={p} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-12 max-w-3xl text-body">
        Not sure which area your matter falls under?{" "}
        <Link href="/contacts" className="link">
          Tell us about it
        </Link>{" "}
        and we will point you to the right person.
      </p>
    </>
  );
}
