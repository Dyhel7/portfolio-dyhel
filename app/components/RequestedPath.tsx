"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/*
 * Alamat yang diminta pengunjung. Halaman 404 dibuat sekali saat build,
 * jadi alamat aslinya baru diketahui di browser.
 */
export default function RequestedPath() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => "/...",
  );
}
