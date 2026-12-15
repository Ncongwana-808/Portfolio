import React from "react";
import { Briefcase, Layers, Database, Wrench, Compass } from "lucide-react";
import { experience, technicalWork } from "@/data/portfolio";

export default function ExperiencePage() {
  return (
    <div className="py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
        Professional Experience
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {experience.role} — {experience.company}
      </h1>
      <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
        <Briefcase className="h-4 w-4" />
        {experience.period} · {experience.location}
      </p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
          {experience.description}
        </p>
        <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
          {experience.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Odoo Customisation",
            icon: Layers,
            desc: "Odoo Studio, QWeb report templates, Python & XML modules, and staging tests.",
          },
          {
            title: "Database Management",
            icon: Database,
            desc: "PostgreSQL, SQL, DBeaver inspection, data imports, validation, and backups.",
          },
          {
            title: "Troubleshooting",
            icon: Wrench,
            desc: "Application log analysis, debugging live ERP issues, and root-cause checks.",
          },
          {
            title: "Business Systems",
            icon: Compass,
            desc: "Invoicing workflows, sales orders, customer references, and ERP reporting.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <Icon className="h-5 w-5 text-blue-600" />
              <h2 className="mt-3 text-sm font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Selected Technical Work &amp; Investigations
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {technicalWork.map((work) => (
            <div
              key={work.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                  {work.tag}
                </span>
                <h3 className="mt-3 text-base font-semibold text-slate-900">{work.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{work.summary}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                  {work.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                {work.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
