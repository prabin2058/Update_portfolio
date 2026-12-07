import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CircleCheck,
  Code,
  Crosshair,
  Lightbulb,
  MonitorSmartphone,
  Smartphone,
  Target,
  TriangleAlert,
  Trophy,
  User,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { MotionWrapper } from "@/components/common/MotionWrapper";
import { GithubIcon } from "@/components/common/SocialIcons";
import { CaseStudyGallery } from "@/components/case-study/CaseStudyGallery";
import { projectsData } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import { siteConfig } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

function getProject(slug: string) {
  const project = projectsData.find((p) => p.id === slug);
  const caseStudy = caseStudies[slug];
  if (!project || !caseStudy) return null;
  return { project, caseStudy };
}

// Every project with a case study is built as a static page.
export function generateStaticParams() {
  return projectsData.filter((p) => caseStudies[p.id]).map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const found = getProject(slug);
  if (!found) return {};
  const { project, caseStudy } = found;
  const title = `${project.title} — Case Study`;
  const url = `/projects/${project.id}`;

  return {
    title,
    description: caseStudy.tagline,
    keywords: [...project.techStack, project.category, "case study", siteConfig.name],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: caseStudy.tagline,
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: caseStudy.tagline,
    },
  };
}

const sections = [
  { id: "overview", label: "Overview" },
  { id: "role", label: "My role" },
  { id: "features", label: "Key features" },
  { id: "how-it-works", label: "How it works" },
  { id: "challenges", label: "Challenges" },
  { id: "screens", label: "Screens" },
  { id: "stack", label: "Tech stack" },
  { id: "results", label: "Results" },
];

function SectionHeading({ index, id, title }: { index: number; id: string; title: string }) {
  return (
    <div className="mb-8">
      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
        {String(index).padStart(2, "0")} — {sections.find((s) => s.id === id)?.label}
      </span>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 font-heading sm:text-3xl dark:text-white">
        {title}
      </h2>
    </div>
  );
}

// Reading the URL happens inside <Suspense>, so navigating here shows the skeleton
// straight away instead of waiting. Every case study is still prerendered at build time.
export default function CaseStudyPage({ params }: Params) {
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

function CaseStudySkeleton() {
  return (
    <div aria-hidden>
    <Container className="animate-pulse py-14">
      <div className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-10 h-7 w-48 rounded-full bg-slate-200 dark:bg-slate-800" />
      <div className="mt-6 h-14 w-3/4 rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="mt-5 h-6 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-12 h-24 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="mt-10 aspect-[16/10] rounded-3xl bg-slate-200 dark:bg-slate-800" />
    </Container>
    </div>
  );
}

async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const found = getProject(slug);
  if (!found) notFound();
  const { project, caseStudy } = found;

  const withStudies = projectsData.filter((p) => caseStudies[p.id]);
  const position = withStudies.findIndex((p) => p.id === project.id);
  const nextProject = withStudies[(position + 1) % withStudies.length];

  const CategoryIcon = project.category === "Mobile" ? Smartphone : Code;
  const pageUrl = `${siteConfig.url}/projects/${project.id}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      headline: `${project.title} — Case Study`,
      description: caseStudy.tagline,
      url: pageUrl,
      image: `${siteConfig.url}${caseStudy.gallery[0]?.src ?? ""}`,
      keywords: project.techStack.join(", "),
      author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${siteConfig.url}/#projects` },
        { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
      ],
    },
  ];

  const facts = [
    { label: "Role", value: caseStudy.facts.role, icon: User },
    { label: "Type", value: caseStudy.facts.type, icon: Briefcase },
    { label: "Platform", value: caseStudy.facts.platform, icon: MonitorSmartphone },
    { label: "Focus", value: caseStudy.facts.focus, icon: Crosshair },
  ];

  return (
    <article className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ───────────── Hero ───────────── */}
      <header className="relative overflow-hidden pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/5" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
            >
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>
            <span aria-hidden>/</span>
            <span className="truncate">{project.title}</span>
          </nav>

          <MotionWrapper>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <CategoryIcon className="h-3.5 w-3.5" />
                {project.category}
              </span>
              <span className="rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                Case study
              </span>
            </div>

            <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 font-heading sm:text-5xl md:text-6xl dark:text-white">
              {project.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">
              {caseStudy.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] dark:bg-white dark:text-slate-900"
                >
                  <GithubIcon className="h-4 w-4" />
                  View on GitHub
                </a>
              )}
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition-all hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              >
                Discuss a similar project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </MotionWrapper>

          {/* Quick facts */}
          <MotionWrapper delay={0.1}>
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
              {facts.map(({ label, value, icon: Icon }) => (
                <div key={label} className="bg-white/90 p-5 dark:bg-slate-900/90">
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </dt>
                  <dd className="mt-2 text-sm font-semibold text-slate-900 sm:text-base dark:text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </MotionWrapper>

          {/* Hero media: the project's walkthrough video */}
          {project.videoUrl && (
            <MotionWrapper delay={0.15}>
              <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl bg-slate-950 shadow-2xl ring-1 ring-slate-900/10 dark:ring-white/10">
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={project.videoPosterUrl}
                  aria-label={`${project.title} walkthrough`}
                >
                  {project.videoWebmUrl && <source src={project.videoWebmUrl} type="video/webm" />}
                  <source src={project.videoUrl} type="video/mp4" />
                </video>
              </div>
            </MotionWrapper>
          )}
        </Container>
      </header>

      {/* ───────────── Body with sticky contents ───────────── */}
      <Container className="pb-20 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                On this page
              </p>
              <ul className="space-y-1 border-l border-slate-200 dark:border-slate-800">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-slate-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0 space-y-20 md:space-y-24">
            {/* 01 Overview */}
            <section id="overview" className="scroll-mt-28">
              <SectionHeading index={1} id="overview" title="The project at a glance" />
              <p className="max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
                {caseStudy.overview}
              </p>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
                  <h3 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <TriangleAlert className="h-5 w-5 text-amber-500" />
                    The problem
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                    {caseStudy.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                  <h3 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <Target className="h-5 w-5 text-emerald-500" />
                    The goals
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {caseStudy.goals.map((goal) => (
                      <li key={goal} className="flex gap-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 02 Role */}
            <section id="role" className="scroll-mt-28">
              <SectionHeading index={2} id="role" title="What I did" />
              <ul className="grid gap-3 md:grid-cols-2">
                {caseStudy.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                  >
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* 03 Features */}
            <section id="features" className="scroll-mt-28">
              <SectionHeading index={3} id="features" title="Key features" />
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {caseStudy.features.map((feature, i) => (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04 How it works */}
            <section id="how-it-works" className="scroll-mt-28">
              <SectionHeading index={4} id="how-it-works" title="How it works" />
              <ol className="relative space-y-6 border-l-2 border-dashed border-emerald-500/30 pl-8">
                {caseStudy.architecture.map((step, i) => (
                  <li key={step.title} className="relative">
                    <span className="absolute -left-[45px] flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 font-mono text-xs font-bold text-white shadow-lg shadow-emerald-500/30">
                      {i + 1}
                    </span>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 05 Challenges */}
            <section id="challenges" className="scroll-mt-28">
              <SectionHeading index={5} id="challenges" title="Challenges & how I solved them" />
              <div className="space-y-4">
                {caseStudy.challenges.map((item) => (
                  <div
                    key={item.challenge}
                    className="grid overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-2 dark:border-slate-800"
                  >
                    <div className="bg-slate-50 p-5 dark:bg-slate-900">
                      <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        <TriangleAlert className="h-3.5 w-3.5" />
                        Challenge
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-800 sm:text-base dark:text-slate-200">
                        {item.challenge}
                      </p>
                    </div>
                    <div className="bg-white p-5 dark:bg-slate-950/60">
                      <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        <Lightbulb className="h-3.5 w-3.5" />
                        Solution
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 06 Screens */}
            <section id="screens" className="scroll-mt-28">
              <SectionHeading index={6} id="screens" title="Screens" />
              <CaseStudyGallery layout={caseStudy.galleryLayout} images={caseStudy.gallery} />
            </section>

            {/* 07 Stack */}
            <section id="stack" className="scroll-mt-28">
              <SectionHeading index={7} id="stack" title="Tech stack" />
              <div className="grid gap-4 sm:grid-cols-2">
                {caseStudy.stackGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {group.label}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 08 Results */}
            <section id="results" className="scroll-mt-28">
              <SectionHeading index={8} id="results" title="Results & what I learned" />
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-xl shadow-emerald-500/20">
                  <h3 className="flex items-center gap-2 font-semibold">
                    <Trophy className="h-5 w-5" />
                    Results
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {caseStudy.outcomes.map((o) => (
                      <li key={o} className="flex gap-2 text-sm leading-relaxed sm:text-base">
                        <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-100" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 dark:border-slate-800 dark:bg-slate-900/70">
                  <h3 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <BookOpen className="h-5 w-5 text-emerald-500" />
                    What I learned
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {caseStudy.learnings.map((l) => (
                      <li key={l} className="flex gap-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Next project + contact */}
            <div className="grid gap-5 md:grid-cols-2">
              {nextProject && nextProject.id !== project.id && (
                <Link
                  href={`/projects/${nextProject.id}`}
                  className="group rounded-3xl border border-slate-200 bg-white/70 p-7 transition-all hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Next case study
                  </span>
                  <span className="mt-3 flex items-center justify-between gap-4 text-xl font-bold text-slate-900 font-heading dark:text-white">
                    {nextProject.title}
                    <ArrowRight className="h-5 w-5 shrink-0 text-emerald-500 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )}
              <Link
                href="/#contact"
                className="group rounded-3xl bg-slate-900 p-7 text-white transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-white dark:text-slate-900"
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400 dark:text-emerald-600">
                  Have a project in mind?
                </span>
                <span className="mt-3 flex items-center justify-between gap-4 text-xl font-bold font-heading">
                  Let&apos;s build it together
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
