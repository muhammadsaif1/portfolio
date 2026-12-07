"use client";

import { useEffect, useState } from "react";

export default function CurrentYear() {
  // Starts with a fixed year so the server and browser render the same HTML,
  // then switches to the real year once it is in the browser
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}
