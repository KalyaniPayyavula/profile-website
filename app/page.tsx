"use client"; // Add this at the very top

import React from "react";

// Skill Tag Component
function SkillTag({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-zinc-300 dark:border-zinc-700 px-4 py-1 text-sm text-zinc-700 dark:text-zinc-300">
      {label}
    </span>
  );
}

// Navbar Component
function Navbar() {
  const links = [
    { name: "Home", href: "#hero" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white dark:bg-black shadow z-50">
      <div className="max-w-6xl mx-auto flex justify-end gap-6 py-4 px-6">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-black dark:text-white font-medium hover:text-blue-500"
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
}

// rest of your Home component...


// Home Page
export default function Home() {
  const skillCategories = [
    { title: "Core", skills: ["JavaScript (ES6+)", "TypeScript", "HTML", "CSS"] },
    { title: "Frameworks & Libraries", skills: ["React", "Next.js", "Angular", "Redux", "Redux-Saga"] },
    { title: "UI & Styling", skills: ["Tailwind CSS", "Bootstrap", "Material UI", "Figma"] },
    { title: "Tooling & Testing", skills: ["Cypress", "Docker", "Postman", "Kibana"] },
    { title: "Architecture", skills: ["RESTful APIs", "Frontend System Design"] },
  ];

  const projects = [
    {
      name: "Portfolio Website",
      description: "This website showcasing my skills and projects, built with Next.js and TypeScript.",
      tech: "Next.js, TypeScript, Tailwind CSS",
      link: "#",
    },
    {
      name: "Reusable React Component Library",
      description: "Developed a library of reusable React components (buttons, modals, inputs) for faster frontend development.",
      tech: "React, TypeScript, Next.js, Tailwind CSS, Material UI",
      link: "#",
    },
    {
      name: "Tax Exempt Sale & Gift Card Features",
      description: "Built complex features for Lowe's web app using React + TypeScript, integrated APIs, optimized performance.",
      tech: "React, TypeScript, Redux, Material UI, REST APIs",
      link: "#",
    },
    {
      name: "Interactive Dashboard & Task Manager",
      description: "Developed dashboards and real-time interactive UI components, implementing event-driven architecture and API integration.",
      tech: "React, TypeScript, Redux-Saga, Next.js, Cypress",
      link: "#",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-black pt-16 pb-20">

        {/* Hero Section */}
        <section
          id="hero"
          className="flex min-h-[70vh] items-center justify-center text-center px-6"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white">
              Kalyani Payyavula
            </h1>

            <p className="mt-4 text-xl md:text-2xl text-zinc-600 dark:text-zinc-400">
              Senior Frontend Engineer • React • TypeScript • Next
            </p>

            <p className="mt-6 max-w-xl text-lg text-zinc-500 dark:text-zinc-400 mx-auto">
              I build scalable web applications and enjoy working with modern
              JavaScript, React, and cloud technologies.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <button
                onClick={() => {
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
              >
                View Projects
              </button>

              <button
                onClick={() => {
                  document.querySelector("#skills")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="border border-blue-500 text-blue-500 px-6 py-2 rounded hover:bg-blue-50 transition"
              >
                My Skills
              </button>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold text-black dark:text-white text-center">
              Frontend Skills
            </h2>

            <div className="mt-10 space-y-8">
              {skillCategories.map((category) => (
                <div key={category.title}>
                  <h3 className="mb-4 text-xl font-medium text-zinc-800 dark:text-zinc-200">{category.title}</h3>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill) => <SkillTag key={skill} label={skill} />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-6 bg-zinc-100 dark:bg-zinc-900">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold text-black dark:text-white text-center">
              Projects
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {projects.map((project) => (
                <a
                  key={project.name}
                  href={project.link}
                  className="block rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 hover:shadow-lg hover:scale-105 transition-all bg-white dark:bg-black"
                >
                  <h3 className="text-xl font-semibold text-black dark:text-white">{project.name}</h3>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">{project.description}</p>
                  <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">{project.tech}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
