import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { projectsData } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    // One page per project case study.
    ...projectsData
      .filter((project) => caseStudies[project.id])
      .map((project) => ({
        url: `${siteConfig.url}/projects/${project.id}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    {
      url: `${siteConfig.url}/Prabin-Karki-CV.pdf`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
