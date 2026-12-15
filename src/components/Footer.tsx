import React from "react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 py-8 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} {profile.name} · {profile.location}
    </footer>
  );
}
