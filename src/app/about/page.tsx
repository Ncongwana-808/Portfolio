import React from "react";
import { GraduationCap, CheckCircle2, Languages } from "lucide-react";
import { education, profile } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">About</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Understanding how systems work internally
        </h1>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
          <p>
            I am an Information and Communications Technology graduate from Durban University of
            Technology (2026), interested in software development, enterprise systems, database
            management, and technology integration.
          </p>
          <p>
            My experience includes working with ERP systems—particularly Odoo—where I troubleshoot
            live software and database issues, customise modules with Python and XML, and explain
            technical information clearly to non-technical users.
          </p>
          <p>
            Beyond application development, my interests extend to database architecture, system
            integration, backend engineering, and Linux/IT infrastructure.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {education.map((edu) => (
          <div
            key={edu.institution}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {edu.period} · {edu.location}
                </p>
                <h2 className="text-base font-semibold text-slate-900">{edu.institution}</h2>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-slate-800">{edu.qualification}</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {edu.status}
            </p>
            {edu.focusAreas.length > 0 && (
              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="text-xs font-medium text-slate-500">Focus Areas</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5">
          <Languages className="h-5 w-5 text-blue-600" />
          <h2 className="text-base font-semibold text-slate-900">Languages</h2>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {profile.languages.map((lang) => (
            <span
              key={lang}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
