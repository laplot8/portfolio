"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const CatMascot = dynamic(
  () => import("./cat-mascot").then((m) => m.CatMascot),
  { ssr: false },
);

export function LazyCatMascot() {
  const [playing, setPlaying] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [petted, setPetted] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const hide = () => {
      setPlaying(false);
      setHidden(true);
    };
    const show = () => setHidden(false);
    const escape = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" &&
        !document.querySelector("#cat-tools:popover-open")
      )
        setPlaying(false);
    };
    window.addEventListener("cat:hide", hide);
    window.addEventListener("cat:show", show);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("cat:hide", hide);
      window.removeEventListener("cat:show", show);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  if (hidden) return null;
  if (playing && !reduced)
    return <CatMascot onRest={() => setPlaying(false)} />;
  return (
    <button
      type="button"
      aria-label={reduced ? "Pet the cat" : "Play with the cat"}
      title={reduced ? "Pet the cat" : "Play with the cat"}
      className="pet group fixed bottom-3 left-3 z-40 w-14 rounded-full drop-shadow-md sm:w-[68px]"
      onClick={() => (reduced ? setPetted(!petted) : setPlaying(true))}
    >
      <svg
        viewBox="0 0 80 76"
        aria-hidden="true"
        stroke="#492915"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          fill="#ffac50"
          d="M12 34Q8 22 13 9Q15 5 30 18Q40 15 50 18Q66 5 67 10L68 34C83 72 -3 72 12 34Z"
        />
        <path
          stroke="none"
          fill="#f17a56"
          d="M16 16L24 22L16 27ZM63 16L55 22L64 27Z"
        />
        <path
          stroke="#bb5919"
          strokeWidth="4"
          d="M33 20L34 25M40 19V27M47 20L46 25"
        />
        <ellipse cx="40" cy="47" rx="19" ry="11" fill="#fff4dc" stroke="none" />
        <g className="kitty-eyes" fill="#382117">
          {[27, 53].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="36" rx="4" ry="5" />
              <circle cx={x + 1} cy="34" r="1.6" stroke="none" fill="white" />
            </g>
          ))}
        </g>
        <path fill="#e88579" d="M37 42H43L40 45Z" />
        <path
          fill="none"
          d="M40 45Q36 51 33 46M40 45Q44 51 47 46M18 42L5 39M18 46L5 49M62 42L75 39M62 46L75 49"
        />
        {[25, 55].map((x) => (
          <ellipse key={x} cx={x} cy="58" rx="9" ry="6" fill="#fff1d4" />
        ))}
      </svg>
      <span
        className={`absolute bottom-full left-0 whitespace-nowrap rounded-2xl border bg-surface px-3 py-2 text-xs font-semibold transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${petted ? "opacity-100" : "opacity-0"} pointer-events-none`}
      >
        {petted ? "Purr ♥" : reduced ? "Pet me" : "Play with me"}
      </span>
    </button>
  );
}
