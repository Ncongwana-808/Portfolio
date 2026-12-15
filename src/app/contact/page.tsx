import React from "react";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">Contact</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Let&apos;s connect
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
        Open to junior software developer, IT support, backend, database, and ERP / Odoo
        opportunities in KwaZulu-Natal or remotely.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Email</p>
            <p className="text-sm font-semibold text-slate-900">{profile.email}</p>
          </div>
        </a>

        <a
          href={`tel:${profile.phone.replace(/\s+/g, "")}`}
          className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Phone className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Phone</p>
            <p className="text-sm font-semibold text-slate-900">{profile.phone}</p>
          </div>
        </a>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
            <Github className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">GitHub</p>
            <p className="text-sm font-semibold text-slate-900">Ncongwana-808 Repositories</p>
          </div>
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Linkedin className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">LinkedIn</p>
            <p className="text-sm font-semibold text-slate-900">Lwazi Ncongwana</p>
          </div>
        </a>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
        <MapPin className="h-4 w-4 text-blue-600" />
        {profile.location}
      </div>
    </div>
  );
}
