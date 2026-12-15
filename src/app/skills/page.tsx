import React from "react";
import { Server } from "lucide-react";
import { skillGroups, strengths } from "@/data/portfolio";

export default function SkillsPage() {
  return (
    <div className="py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
        Technical Skills
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Working Skills Inventory
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
        A transparent overview of technologies I have worked with across professional, academic,
        and personal environments.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-base font-semibold text-slate-900">{group.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((skill) => (
                <li key={skill.name} className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-slate-800">{skill.name}</span>
                  <span className="text-xs text-slate-500">{skill.level}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Server className="h-4 w-4 text-blue-600" />
          <h2 className="text-sm font-semibold text-slate-900">Professional Strengths</h2>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {strengths.map((s) => (
            <span
              key={s}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
