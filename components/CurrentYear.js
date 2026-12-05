"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientYear = () => String(new Date().getFullYear());
const getServerYear = () => "2026";

export default function CurrentYear() {
  return useSyncExternalStore(subscribe, getClientYear, getServerYear);
}
