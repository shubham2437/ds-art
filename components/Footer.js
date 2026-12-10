"use client";

import { useEffect, useState } from "react";

/* The year is set after mount, so it is never read while the page is prerendered. */
export default function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="site-footer">
      <p>
        Made and managed by{" "}
        <a href="https://dsart.in/" target="_blank" rel="noopener">dsart.in</a>
      </p>
      <p className="site-footer-copy">© {year} DsArt. All rights reserved.</p>
    </footer>
  );
}
