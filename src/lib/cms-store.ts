import { prisma } from "@/lib/prisma";
import {
  siteConfig,
  portfolioProjects as defaultPortfolioProjects,
  type PortfolioProject,
} from "@/lib/site-config";
import {
  newsArticles as defaultNewsArticles,
  type NewsArticle,
} from "@/lib/news-data";

export interface CompanySettings {
  companyName: string;
  brandName: string;
  tagline: string;
  description: string;
  siteUrl: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  hours: string;
}

export interface AnalyticsSettings {
  gaMeasurementId: string;
  gaEnabled: boolean;
}

export interface CmsData {
  company: CompanySettings;
  analytics: AnalyticsSettings;
  news: NewsArticle[];
  portfolio: PortfolioProject[];
  updatedAt: string;
}

let seedPromise: Promise<void> | null = null;

async function ensureSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    const existingSetting = await prisma.siteSetting.findUnique({
      where: { id: 1 },
    });

    if (!existingSetting) {
      await prisma.siteSetting.create({
        data: {
          id: 1,
          companyName: siteConfig.companyName,
          brandName: siteConfig.brandName,
          tagline: siteConfig.tagline,
          description: siteConfig.description,
          siteUrl: siteConfig.url,
          email: siteConfig.contact.email,
          phone: siteConfig.contact.phone,
          whatsappNumber: siteConfig.contact.whatsappNumber,
          address: siteConfig.contact.address,
          hours: siteConfig.contact.hours,
          gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
          gaEnabled: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
        },
      });
    }

    const newsCount = await prisma.newsArticle.count();
    if (newsCount === 0) {
      await prisma.newsArticle.createMany({
        data: defaultNewsArticles.map((article) => ({
          slug: article.slug,
          title: article.title,
          category: article.category,
          publishedAt: article.publishedAt,
          readTime: article.readTime,
          author: article.author,
          excerpt: article.excerpt,
          featured: Boolean(article.featured),
          keyTakeaways: article.keyTakeaways,
          sections: article.sections,
        })),
        skipDuplicates: true,
      });
    }

    const portfolioCount = await prisma.portfolioProject.count();
    if (portfolioCount === 0) {
      await prisma.portfolioProject.createMany({
        data: defaultPortfolioProjects.map((project, index) => ({
          id: project.id,
          title: project.title,
          category: project.category,
          tag: project.tag,
          challenge: project.challenge,
          solution: project.solution,
          impact: project.impact,
          sortOrder: index,
        })),
        skipDuplicates: true,
      });
    }
  })().catch((err) => {
    seedPromise = null;
    throw err;
  });

  return seedPromise;
}

function mapNewsRow(row: {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  featured: boolean;
  featuredImage: string | null;
  keyTakeaways: unknown;
  sections: unknown;
}): NewsArticle {
  return {
    slug: row.slug,
    title: row.title,
    category: row.category as NewsArticle["category"],
    publishedAt: row.publishedAt,
    readTime: row.readTime,
    author: row.author,
    excerpt: row.excerpt,
    featured: row.featured,
    featuredImage: row.featuredImage || "",
    keyTakeaways: Array.isArray(row.keyTakeaways)
      ? (row.keyTakeaways as string[])
      : [],
    sections: Array.isArray(row.sections)
      ? (row.sections as NewsArticle["sections"])
      : [],
  };
}

export async function getCmsData(): Promise<CmsData> {
  await ensureSeeded();

  const [setting, newsRows, portfolioRows] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: 1 } }),
    prisma.newsArticle.findMany({
      orderBy: [{ featured: "desc" }, { id: "desc" }],
    }),
    prisma.portfolioProject.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    }),
  ]);

  const company: CompanySettings = setting
    ? {
        companyName: setting.companyName,
        brandName: setting.brandName,
        tagline: setting.tagline,
        description: setting.description,
        siteUrl: setting.siteUrl,
        email: setting.email,
        phone: setting.phone,
        whatsappNumber: setting.whatsappNumber,
        address: setting.address,
        hours: setting.hours,
      }
    : {
        companyName: siteConfig.companyName,
        brandName: siteConfig.brandName,
        tagline: siteConfig.tagline,
        description: siteConfig.description,
        siteUrl: siteConfig.url,
        email: siteConfig.contact.email,
        phone: siteConfig.contact.phone,
        whatsappNumber: siteConfig.contact.whatsappNumber,
        address: siteConfig.contact.address,
        hours: siteConfig.contact.hours,
      };

  const analytics: AnalyticsSettings = setting
    ? {
        gaMeasurementId: setting.gaMeasurementId,
        gaEnabled: setting.gaEnabled,
      }
    : {
        gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
        gaEnabled: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
      };

  return {
    company,
    analytics,
    news: newsRows.map(mapNewsRow),
    portfolio: portfolioRows.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category as PortfolioProject["category"],
      tag: p.tag,
      challenge: p.challenge,
      solution: p.solution,
      impact: p.impact,
      images: Array.isArray(p.images)
        ? (p.images.filter((x): x is string => typeof x === "string"))
        : [],
    })),
    updatedAt: (setting?.updatedAt ?? new Date()).toISOString(),
  };
}

export async function updateCompanySettings(
  company: CompanySettings
): Promise<CmsData> {
  await ensureSeeded();

  await prisma.siteSetting.upsert({
    where: { id: 1 },
    update: {
      companyName: company.companyName,
      brandName: company.brandName,
      tagline: company.tagline,
      description: company.description,
      siteUrl: company.siteUrl,
      email: company.email,
      phone: company.phone,
      whatsappNumber: company.whatsappNumber,
      address: company.address,
      hours: company.hours,
    },
    create: {
      id: 1,
      ...company,
      gaMeasurementId: "",
      gaEnabled: false,
    },
  });

  return getCmsData();
}

export async function updateAnalyticsSettings(
  analytics: AnalyticsSettings
): Promise<CmsData> {
  await ensureSeeded();

  await prisma.siteSetting.update({
    where: { id: 1 },
    data: {
      gaMeasurementId: analytics.gaMeasurementId,
      gaEnabled: analytics.gaEnabled,
    },
  });

  return getCmsData();
}

export async function upsertNewsArticle(
  article: NewsArticle,
  originalSlug?: string
): Promise<CmsData> {
  await ensureSeeded();

  await prisma.$transaction(async (tx) => {
    if (article.featured) {
      await tx.newsArticle.updateMany({
        where: { featured: true },
        data: { featured: false },
      });
    }

    const targetSlug = originalSlug || article.slug;
    const existing = await tx.newsArticle.findUnique({
      where: { slug: targetSlug },
    });

    if (existing) {
      await tx.newsArticle.update({
        where: { id: existing.id },
        data: {
          slug: article.slug,
          title: article.title,
          category: article.category,
          publishedAt: article.publishedAt,
          readTime: article.readTime,
          author: article.author,
          excerpt: article.excerpt,
          featured: Boolean(article.featured),
          featuredImage: article.featuredImage || null,
          keyTakeaways: article.keyTakeaways,
          sections: article.sections,
        },
      });
    } else {
      await tx.newsArticle.create({
        data: {
          slug: article.slug,
          title: article.title,
          category: article.category,
          publishedAt: article.publishedAt,
          readTime: article.readTime,
          author: article.author,
          excerpt: article.excerpt,
          featured: Boolean(article.featured),
          featuredImage: article.featuredImage || null,
          keyTakeaways: article.keyTakeaways,
          sections: article.sections,
        },
      });
    }
  });

  return getCmsData();
}

export async function deleteNewsArticle(slug: string): Promise<CmsData> {
  await ensureSeeded();

  await prisma.newsArticle.deleteMany({
    where: { slug },
  });

  return getCmsData();
}

export async function upsertPortfolioProject(
  project: PortfolioProject
): Promise<CmsData> {
  await ensureSeeded();

  await prisma.portfolioProject.upsert({
    where: { id: project.id },
    update: {
      title: project.title,
      category: project.category,
      tag: project.tag,
      challenge: project.challenge,
      solution: project.solution,
      impact: project.impact,
      images: project.images || [],
    },
    create: {
      id: project.id,
      title: project.title,
      category: project.category,
      tag: project.tag,
      challenge: project.challenge,
      solution: project.solution,
      impact: project.impact,
      images: project.images || [],
      sortOrder: 0,
    },
  });

  return getCmsData();
}

export async function deletePortfolioProject(id: string): Promise<CmsData> {
  await ensureSeeded();

  await prisma.portfolioProject.deleteMany({
    where: { id },
  });

  return getCmsData();
}
