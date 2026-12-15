(()=>{"use strict";module.exports=["[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ExternalLink
]);
/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)");
;
const ExternalLink = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])("ExternalLink", [
    [
        "path",
        {
            d: "M15 3h6v6",
            key: "1q9fwt"
        }
    ],
    [
        "path",
        {
            d: "M10 14 21 3",
            key: "gplh6r"
        }
    ],
    [
        "path",
        {
            d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
            key: "a6xqqp"
        }
    ]
]);
;
}),"[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript) <export default as ExternalLink>",((__turbopack_context__) => {


__turbopack_context__.s([
    "ExternalLink",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript)");
}),"[project]/src/app/projects/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ProjectsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/portfolio.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function ProjectsPage() {
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("All");
    const filtered = filter === "All" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["projects"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["projects"].filter((p)=>p.category === filter);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "py-12 sm:py-16",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-end",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-semibold uppercase tracking-wider text-blue-600",
                                children: "Projects"
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/page.tsx",
                                lineNumber: 17,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl",
                                children: "Personal & Academic Work"
                            }, void 0, false, {
                                fileName: "[project]/src/app/projects/page.tsx",
                                lineNumber: 18,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/projects/page.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "inline-flex rounded-lg border border-slate-200 bg-white p-1",
                        children: [
                            "All",
                            "Personal",
                            "Academic"
                        ].map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setFilter(tab),
                                className: `rounded-md px-3 py-1.5 text-xs font-medium transition ${filter === tab ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"}`,
                                children: tab
                            }, tab, false, {
                                fileName: "[project]/src/app/projects/page.tsx",
                                lineNumber: 24,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/projects/page.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/projects/page.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
                children: filtered.map((project)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-medium text-slate-500",
                                                children: project.category
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/projects/page.tsx",
                                                lineNumber: 47,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700",
                                                children: project.status
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/projects/page.tsx",
                                                lineNumber: 48,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/projects/page.tsx",
                                        lineNumber: 46,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mt-2.5 text-base font-semibold text-slate-900",
                                        children: project.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/projects/page.tsx",
                                        lineNumber: 52,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2 text-sm leading-relaxed text-slate-600",
                                        children: project.description
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/projects/page.tsx",
                                        lineNumber: 53,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/projects/page.tsx",
                                lineNumber: 45,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap gap-1.5",
                                        children: project.stack.map((tech)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700",
                                                children: tech
                                            }, tech, false, {
                                                fileName: "[project]/src/app/projects/page.tsx",
                                                lineNumber: 59,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/projects/page.tsx",
                                        lineNumber: 57,
                                        columnNumber: 15
                                    }, this),
                                    project.link && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: project.link,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700",
                                        children: [
                                            "View on GitHub",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                className: "h-3.5 w-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/projects/page.tsx",
                                                lineNumber: 75,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/projects/page.tsx",
                                        lineNumber: 68,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/projects/page.tsx",
                                lineNumber: 56,
                                columnNumber: 13
                            }, this)
                        ]
                    }, project.title, true, {
                        fileName: "[project]/src/app/projects/page.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/projects/page.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/projects/page.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),"[project]/src/data/portfolio.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "education",
    ()=>education,
    "experience",
    ()=>experience,
    "profile",
    ()=>profile,
    "projects",
    ()=>projects,
    "skillGroups",
    ()=>skillGroups,
    "strengths",
    ()=>strengths,
    "technicalWork",
    ()=>technicalWork
]);
const profile = {
    name: "Lwazi Ncongwana",
    location: "Clermont, KwaZulu-Natal, South Africa",
    email: "lwazikhulu273@gmail.com",
    phone: "068 370 1694",
    github: "https://github.com/Ncongwana-808?tab=repositories",
    githubProfile: "https://github.com/Ncongwana-808",
    linkedin: "https://www.linkedin.com/in/lwazi-ncongwana-a960012a9",
    headline: "ICT Graduate · ERP & Odoo Developer · Backend & Database Enthusiast",
    summary: "An Information and Communications Technology graduate from Durban University of Technology (2026) with hands-on experience troubleshooting software and database issues on a live Odoo ERP system, building expertise in backend engineering, databases, and enterprise software integration.",
    languages: [
        "Zulu (Fluent)",
        "English (Fluent)"
    ]
};
const education = [
    {
        institution: "Durban University of Technology (DUT)",
        location: "Durban",
        qualification: "Bachelor of Information and Communications Technology (BICT)",
        period: "2026",
        status: "Completed",
        focusAreas: [
            "Software Development",
            "Database Management",
            "Web Development",
            "Systems Analysis & Design",
            "Mobile Application Development"
        ]
    },
    {
        institution: "Sthengile Senior Secondary School",
        location: "Durban",
        qualification: "Matric",
        period: "2022",
        status: "Completed",
        focusAreas: []
    }
];
const experience = {
    role: "Software Development Intern",
    company: "XRA (Pty) Ltd",
    location: "KwaZulu-Natal, South Africa",
    period: "2026 – Present",
    description: "XRA works with ERP solutions, particularly Odoo, helping businesses implement, configure, and customise business management systems.",
    highlights: [
        "Troubleshoot and resolve software issues on a live Odoo ERP system using application logs, code, and database analysis.",
        "Test software changes to confirm they work correctly and meet business requirements.",
        "Work with SQL and PostgreSQL for database management, data imports, and data validation.",
        "Develop and customise Odoo ERP functionality and custom modules using Python and XML, based on business requirements."
    ]
};
const technicalWork = [
    {
        title: "Odoo Invoice Status Investigation",
        tag: "ERP Logic & Accounting",
        stack: [
            "Odoo 18",
            "Python",
            "PostgreSQL"
        ],
        summary: "Investigated Odoo invoice status behaviour to understand differences between calculations based on delivered quantities versus invoiced quantities across partial and full invoicing.",
        points: [
            "Analysed sales order, delivered, and invoiced quantity workflows",
            "Evaluated potential changes without disrupting standard accounting logic"
        ]
    },
    {
        title: "Custom Odoo Invoice Reporting",
        tag: "Reporting & QWeb",
        stack: [
            "Odoo Studio",
            "QWeb",
            "Python",
            "PostgreSQL"
        ],
        summary: "Worked on customising invoice reports to retrieve and display additional business information from related records.",
        points: [
            "Integrated External Order Number and Sales Order customer references",
            "Modified existing QWeb report layouts and invoice templates"
        ]
    },
    {
        title: "Odoo Database Restoration & Setup",
        tag: "Database & Environment",
        stack: [
            "PostgreSQL",
            "Windows",
            "Python",
            "Odoo"
        ],
        summary: "Set up local Odoo development environments and restored existing PostgreSQL database backups for testing and troubleshooting.",
        points: [
            "Configured PostgreSQL users, permissions, and extensions",
            "Managed custom addons and resolved database dependency issues"
        ]
    },
    {
        title: "Sage Pastel Partner & Odoo Integration Research",
        tag: "Integration Research",
        stack: [
            "Sage Pastel Partner",
            "Odoo",
            "Python",
            "SDKs / APIs"
        ],
        summary: "Conducted technical research into integrating Sage Pastel Partner with Odoo, evaluating SDK access, licensing, and system communication.",
        points: [
            "Explored Sage Pastel Partner Developer SDK and authorisation requirements",
            "Documented compatibility, client licensing, and testing considerations"
        ]
    }
];
const projects = [
    {
        title: "Lost In Space",
        category: "Personal",
        status: "In Progress",
        stack: [
            "Next.js 15",
            "React",
            "Tailwind CSS",
            "Git / GitHub"
        ],
        description: "A web development project built with the Next.js 15 and React ecosystem, practicing modern frontend workflows, dependency management, and Git branching.",
        link: "https://github.com/T9039/Lost-In-Space"
    },
    {
        title: "Home Server & Infrastructure Exploration",
        category: "Personal",
        status: "Exploration",
        stack: [
            "Linux",
            "Networking",
            "Self-Hosting"
        ],
        description: "Exploring repurposing existing laptop hardware into a local Linux home server for self-hosted applications, storage, and remote access."
    },
    {
        title: "Articulation Project",
        category: "Personal",
        status: "In Exploration",
        stack: [
            "Software Development"
        ],
        description: "A separate coding project currently under exploration to build practical software development experience."
    },
    {
        title: "Student Recruitment Android Application",
        category: "Academic",
        status: "Academic Project",
        stack: [
            "Kotlin",
            "Firebase",
            "Android"
        ],
        description: "An academic mobile application focused on student recruitment workflows, built with Kotlin and Firebase."
    },
    {
        title: "Database Development Project",
        category: "Academic",
        status: "Academic Project",
        stack: [
            "SQL",
            "ERD",
            "Database Design"
        ],
        description: "An academic database engineering project covering relational schema design, Entity Relationship Diagrams, and SQL querying."
    },
    {
        title: "Website Development Project",
        category: "Academic",
        status: "Academic Project",
        stack: [
            "JavaScript",
            "HTML",
            "CSS"
        ],
        description: "An academic web development project applying core frontend technologies to build a structured web interface."
    }
];
const skillGroups = [
    {
        title: "Troubleshooting & Support",
        items: [
            {
                name: "Troubleshooting & Debugging",
                level: "Practical experience"
            },
            {
                name: "Log Analysis",
                level: "Practical experience"
            },
            {
                name: "Software Testing",
                level: "Practical experience"
            },
            {
                name: "Problem Solving",
                level: "Core strength"
            }
        ]
    },
    {
        title: "ERP & Databases",
        items: [
            {
                name: "Odoo ERP & Studio",
                level: "Practical ERP experience"
            },
            {
                name: "QWeb / XML",
                level: "Practical experience"
            },
            {
                name: "PostgreSQL & SQL",
                level: "Practical exposure"
            },
            {
                name: "Data Imports & Validation",
                level: "Practical experience"
            },
            {
                name: "DBeaver",
                level: "Practical experience"
            }
        ]
    },
    {
        title: "Languages & Tools",
        items: [
            {
                name: "Python",
                level: "Practical experience"
            },
            {
                name: "Git & GitHub",
                level: "Comfortable"
            },
            {
                name: "Next.js / HTML / CSS",
                level: "Project experience"
            },
            {
                name: "JavaScript",
                level: "Beginner"
            },
            {
                name: "Kotlin & Firebase",
                level: "Academic exposure"
            }
        ]
    }
];
const strengths = [
    "Analytical problem-solving",
    "Technical troubleshooting",
    "Independent research",
    "Technical communication",
    "Understanding business requirements",
    "Working with existing systems",
    "Version control & Git workflows",
    "Adaptability & fast learning"
];
})];})()

//# sourceMappingURL=_1c7uy7ywerpna._.js.map