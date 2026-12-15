"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowUpRight,
  Github,
  Linkedin,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Cpu,
} from "lucide-react";
import { profile } from "@/data/portfolio";

const quickLinks = [
  {
    href: "/about",
    title: "About & Education",
    desc: "BICT graduate (DUT, 2026), academic background, and languages.",
    icon: GraduationCap,
  },
  {
    href: "/experience",
    title: "Experience & Technical Work",
    desc: "Software Development Intern at XRA (Pty) Ltd & Odoo ERP investigations.",
    icon: Briefcase,
  },
  {
    href: "/projects",
    title: "Projects",
    desc: "Personal & academic builds across Next.js, Kotlin, SQL, and Linux.",
    icon: FolderGit2,
  },
  {
    href: "/skills",
    title: "Skills & Strengths",
    desc: "Odoo, Python, PostgreSQL, troubleshooting, and core strengths.",
    icon: Cpu,
  },
];

export default function HomePage() {
  return (
    <div className="py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-3xl"
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
          <MapPin className="h-3.5 w-3.5 text-blue-600" />
          {profile.location}
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg font-medium text-blue-700 sm:text-xl">
          {profile.headline}
        </p>

        <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
          {profile.summary}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            View Experience
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Get in Touch
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </motion.div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2">
        {quickLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-blue-600" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
