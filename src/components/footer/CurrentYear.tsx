"use client";

import { useEffect, useState } from "react";

/** Tahun sekarang (dari server saat build, diperbarui di browser). */
export function CurrentYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
