"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  BarChart3,
  Newspaper,
  Briefcase,
  LogOut,
  ExternalLink,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Save,
  Upload,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  ShieldCheck,
} from "lucide-react";
import { MeghaLogo } from "@/components/brand/MeghaLogo";
import type { CmsData, CompanySettings, AnalyticsSettings } from "@/lib/cms-store";
import type { NewsArticle } from "@/lib/news-data";
import type { PortfolioProject } from "@/lib/site-config";

type TabId =
  | "overview"
  | "company"
  | "analytics"
  | "news"
  | "portfolio"
  | "account";

interface AdminUserInfo {
  id: number;
  email: string;
  name: string;
  role: string;
}

interface AdminDashboardProps {
  initialData: CmsData;
  adminUser: AdminUserInfo;
}

const NEWS_CATEGORIES: NewsArticle["category"][] = [
  "AI Implementation",
  "Cyber Security",
  "Multimedia & Digital",
  "Insight Perusahaan",
];

const PORTFOLIO_CATEGORIES: PortfolioProject["category"][] = [
  "AI Implementation",
  "Cyber Security",
  "Graphic Design",
  "Web & App Development",
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 120);
}

export function AdminDashboard({
  initialData,
  adminUser: initialAdmin,
}: AdminDashboardProps) {
  const router = useRouter();
  const [cms, setCms] = useState<CmsData>(initialData);
  const [adminUser, setAdminUser] = useState<AdminUserInfo>(initialAdmin);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [accountForm, setAccountForm] = useState({
    name: initialAdmin.name,
    email: initialAdmin.email,
    currentPassword: "",
    newPassword: "",
  });

  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  // Company form state
  const [companyForm, setCompanyForm] = useState<CompanySettings>(
    initialData.company
  );

  // Analytics form state
  const [analyticsForm, setAnalyticsForm] = useState<AnalyticsSettings>(
    initialData.analytics
  );

  // News editor state
  const [editingNewsSlug, setEditingNewsSlug] = useState<string | null>(null);
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [uploadingNewsImage, setUploadingNewsImage] = useState(false);
  const [newsForm, setNewsForm] = useState({
    title: "",
    slug: "",
    category: "AI Implementation" as NewsArticle["category"],
    publishedAt: "22 Desember 2026",
    readTime: "4 menit baca",
    author: "Tim Redaksi — PT Morris Megha Digital",
    excerpt: "",
    featured: false,
    featuredImage: "",
    keyTakeawaysText: "",
    sectionHeading: "Pembahasan Utama",
    sectionParagraphsText: "",
  });

  // Portfolio editor state
  const [showPortfolioForm, setShowPortfolioForm] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [portfolioForm, setPortfolioForm] = useState<PortfolioProject>({
    id: "",
    title: "",
    category: "AI Implementation",
    tag: "AI Implementation",
    challenge: "",
    solution: "",
    impact: "",
    images: [],
  });

  function showNotification(type: "success" | "error", text: string) {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleSaveAccount(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/account", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(accountForm),
      });
      const json = await res.json();
      if (!res.ok) {
        showNotification("error", json?.error || "Gagal memperbarui akun admin.");
      } else {
        setAdminUser(json.admin);
        setAccountForm((p) => ({
          ...p,
          name: json.admin.name,
          email: json.admin.email,
          currentPassword: "",
          newPassword: "",
        }));
        showNotification("success", "Akun admin & password berhasil diperbarui di MySQL.");
      }
    } catch {
      showNotification("error", "Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveCompany(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "company", payload: companyForm }),
      });
      const json = await res.json();
      if (!res.ok) {
        showNotification("error", json?.error || "Gagal menyimpan info perusahaan.");
      } else {
        setCms(json.data);
        showNotification("success", "Informasi perusahaan berhasil diperbarui & langsung tayang di website.");
      }
    } catch {
      showNotification("error", "Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveAnalytics(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "analytics", payload: analyticsForm }),
      });
      const json = await res.json();
      if (!res.ok) {
        showNotification("error", json?.error || "Gagal menyimpan pengaturan Google Analytics.");
      } else {
        setCms(json.data);
        setAnalyticsForm(json.data.analytics);
        showNotification("success", "Pengaturan Google Analytics (GA4) berhasil disimpan.");
      }
    } catch {
      showNotification("error", "Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  function openNewNewsEditor() {
    setEditingNewsSlug(null);
    setNewsForm({
      title: "",
      slug: "",
      category: "AI Implementation",
      publishedAt: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
      readTime: "4 menit baca",
      author: "Tim Redaksi — PT Morris Megha Digital",
      excerpt: "",
      featured: false,
      featuredImage: "",
      keyTakeawaysText: "",
      sectionHeading: "Pembahasan Utama",
      sectionParagraphsText: "",
    });
    setShowNewsForm(true);
  }

  function openEditNewsEditor(article: NewsArticle) {
    setEditingNewsSlug(article.slug);
    const firstSec = article.sections[0];
    setNewsForm({
      title: article.title,
      slug: article.slug,
      category: article.category,
      publishedAt: article.publishedAt,
      readTime: article.readTime,
      author: article.author,
      excerpt: article.excerpt,
      featured: Boolean(article.featured),
      featuredImage: article.featuredImage || "",
      keyTakeawaysText: article.keyTakeaways.join("\n"),
      sectionHeading: firstSec?.heading || "Pembahasan Utama",
      sectionParagraphsText: article.sections
        .flatMap((s) => s.paragraphs)
        .join("\n\n"),
    });
    setShowNewsForm(true);
  }

  async function handleUploadNewsImage(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploadingNewsImage(true);
    try {
      const fd = new FormData();
      fd.append("folder", "news");
      fd.append("files", files[0]);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        showNotification("error", json?.error || "Gagal mengunggah feature image.");
      } else if (Array.isArray(json.urls) && json.urls[0]) {
        setNewsForm((prev) => ({ ...prev, featuredImage: json.urls[0] }));
        showNotification(
          "success",
          'Feature image berhasil diunggah. Klik "Simpan Artikel" untuk menyimpan ke database.'
        );
      }
    } catch {
      showNotification("error", "Gagal mengunggah gambar ke server.");
    } finally {
      setUploadingNewsImage(false);
    }
  }

  async function handleSaveNews(e: FormEvent) {
    e.preventDefault();
    setSaving(true);

    const keyTakeaways = newsForm.keyTakeawaysText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const paragraphs = newsForm.sectionParagraphsText
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      originalSlug: editingNewsSlug || undefined,
      slug: newsForm.slug.trim() || slugify(newsForm.title),
      title: newsForm.title.trim(),
      category: newsForm.category,
      publishedAt: newsForm.publishedAt.trim(),
      readTime: newsForm.readTime.trim(),
      author: newsForm.author.trim(),
      excerpt: newsForm.excerpt.trim(),
      featured: newsForm.featured,
      featuredImage: newsForm.featuredImage.trim(),
      keyTakeaways: keyTakeaways.length > 0 ? keyTakeaways : [newsForm.excerpt.trim()],
      sections: [
        {
          heading: newsForm.sectionHeading.trim() || "Pembahasan Utama",
          paragraphs: paragraphs.length > 0 ? paragraphs : [newsForm.excerpt.trim()],
        },
      ],
    };

    try {
      const res = await fetch("/api/admin/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        showNotification("error", json?.error || "Gagal menyimpan berita.");
      } else {
        setCms(json.data);
        setShowNewsForm(false);
        showNotification(
          "success",
          editingNewsSlug
            ? "Artikel berita berhasil diperbarui."
            : "Artikel berita baru berhasil dipublikasikan."
        );
      }
    } catch {
      showNotification("error", "Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteNews(slug: string, title: string) {
    if (!window.confirm(`Hapus artikel "${title}"?`)) return;
    setSaving(true);
    try {
      const res = await fetch(
        `/api/admin/news?slug=${encodeURIComponent(slug)}`,
        { method: "DELETE" }
      );
      const json = await res.json();
      if (!res.ok) {
        showNotification("error", json?.error || "Gagal menghapus berita.");
      } else {
        setCms(json.data);
        showNotification("success", "Artikel berita berhasil dihapus.");
      }
    } catch {
      showNotification("error", "Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  function openNewPortfolioEditor() {
    setPortfolioForm({
      id: "",
      title: "",
      category: "AI Implementation",
      tag: "AI Implementation",
      challenge: "",
      solution: "",
      impact: "",
      images: [],
    });
    setShowPortfolioForm(true);
  }

  function openEditPortfolioEditor(project: PortfolioProject) {
    setPortfolioForm({ ...project, images: project.images ? [...project.images] : [] });
    setShowPortfolioForm(true);
  }

  async function handleUploadPortfolioImages(files: FileList | null) {
    if (!files || files.length === 0) return;
    const existingCount = portfolioForm.images?.length || 0;
    if (existingCount + files.length > 12) {
      showNotification("error", "Maksimal 12 gambar per proyek portofolio.");
      return;
    }

    setUploadingImages(true);
    try {
      const fd = new FormData();
      Array.from(files).forEach((file) => fd.append("files", file));
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        showNotification("error", json?.error || "Gagal mengunggah gambar.");
      } else {
        setPortfolioForm((prev) => ({
          ...prev,
          images: [...(prev.images || []), ...(json.urls as string[])],
        }));
        showNotification(
          "success",
          `${(json.urls as string[]).length} gambar berhasil diunggah. Klik "Simpan Proyek" untuk menyimpan ke database.`
        );
      }
    } catch {
      showNotification("error", "Gagal mengunggah gambar ke server.");
    } finally {
      setUploadingImages(false);
    }
  }

  function movePortfolioImage(index: number, delta: -1 | 1) {
    setPortfolioForm((prev) => {
      const imgs = [...(prev.images || [])];
      const target = index + delta;
      if (target < 0 || target >= imgs.length) return prev;
      [imgs[index], imgs[target]] = [imgs[target], imgs[index]];
      return { ...prev, images: imgs };
    });
  }

  function removePortfolioImage(index: number) {
    setPortfolioForm((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== index),
    }));
  }

  async function handleSavePortfolio(e: FormEvent) {
    e.preventDefault();
    setSaving(true);

    const payload: PortfolioProject = {
      ...portfolioForm,
      id: portfolioForm.id.trim() || slugify(portfolioForm.title),
      tag: portfolioForm.tag.trim() || portfolioForm.category,
    };

    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        showNotification("error", json?.error || "Gagal menyimpan portofolio.");
      } else {
        setCms(json.data);
        setShowPortfolioForm(false);
        showNotification("success", "Proyek portofolio berhasil disimpan.");
      }
    } catch {
      showNotification("error", "Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeletePortfolio(id: string, title: string) {
    if (!window.confirm(`Hapus proyek portofolio "${title}"?`)) return;
    setSaving(true);
    try {
      const res = await fetch(
        `/api/admin/portfolio?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      const json = await res.json();
      if (!res.ok) {
        showNotification("error", json?.error || "Gagal menghapus portofolio.");
      } else {
        setCms(json.data);
        showNotification("success", "Proyek portofolio berhasil dihapus.");
      }
    } catch {
      showNotification("error", "Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  }

  const navItems: Array<{
    id: TabId;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: string | number;
  }> = [
    { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
    { id: "company", label: "Informasi Perusahaan", icon: Building2 },
    {
      id: "news",
      label: "Berita / News",
      icon: Newspaper,
      badge: cms.news.length,
    },
    {
      id: "portfolio",
      label: "Portofolio",
      icon: Briefcase,
      badge: cms.portfolio.length,
    },
    {
      id: "analytics",
      label: "Google Analytics",
      icon: BarChart3,
      badge: cms.analytics.gaEnabled ? "ON" : "OFF",
    },
    { id: "account", label: "Akun Admin", icon: ShieldCheck },
  ];

  return (
    <div className="flex min-h-screen bg-ice-surface text-slate-900">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-navy-deep text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <MeghaLogo variant="dark" className="h-8 w-auto" />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup sidebar"
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 px-4 py-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-cyan-electric text-navy-deep"
                    : "text-slate-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </span>
                {item.badge !== undefined ? (
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-navy-deep/15 text-navy-deep"
                        : "bg-white/10 text-cyan-electric"
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-4">
          <Link
            href="/"
            target="_blank"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-electric hover:text-cyan-electric"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Buka Website Publik
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/8 px-4 py-2.5 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20 hover:text-rose-200"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Keluar ({adminUser.email})
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-6 lg:px-10">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu sidebar"
              className="rounded-lg border border-slate-200 p-2 text-navy-corporate lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold text-navy-corporate sm:text-xl">
                {navItems.find((i) => i.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-slate-500">
                CMS PT Morris Megha Digital
              </p>
            </div>
          </div>

          <span className="hidden rounded-full bg-ice-surface px-3.5 py-1.5 text-xs font-medium text-slate-600 sm:inline-flex">
            Terakhir diperbarui:{" "}
            {new Date(cms.updatedAt).toLocaleString("id-ID")}
          </span>
        </header>

        <div className="mx-auto w-full max-w-6xl flex-1 p-6 lg:p-10">
          {toast ? (
            <div
              role="status"
              className={`mb-6 flex items-center gap-3 rounded-xl border p-4 text-sm font-medium ${
                toast.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-rose-200 bg-rose-50 text-rose-900"
              }`}
            >
              {toast.type === "success" ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="h-5 w-5 shrink-0 text-rose-600" />
              )}
              <span>{toast.text}</span>
            </div>
          ) : null}

          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" ? (
            <div className="space-y-8">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="consult-card p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Total Berita
                  </p>
                  <p className="mt-3 font-display text-3xl font-bold text-navy-corporate">
                    {cms.news.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("news")}
                    className="mt-4 text-xs font-semibold text-cyan-deep hover:underline"
                  >
                    Kelola Berita →
                  </button>
                </div>

                <div className="consult-card p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Total Portofolio
                  </p>
                  <p className="mt-3 font-display text-3xl font-bold text-navy-corporate">
                    {cms.portfolio.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("portfolio")}
                    className="mt-4 text-xs font-semibold text-cyan-deep hover:underline"
                  >
                    Kelola Portofolio →
                  </button>
                </div>

                <div className="consult-card p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Google Analytics (GA4)
                  </p>
                  <p className="mt-3 font-display text-xl font-bold text-navy-corporate">
                    {cms.analytics.gaEnabled && cms.analytics.gaMeasurementId
                      ? cms.analytics.gaMeasurementId
                      : "Belum Aktif"}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("analytics")}
                    className="mt-4 text-xs font-semibold text-cyan-deep hover:underline"
                  >
                    Atur GA4 →
                  </button>
                </div>

                <div className="consult-card p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email Perusahaan
                  </p>
                  <p className="mt-3 truncate font-display text-base font-bold text-navy-corporate">
                    {cms.company.email}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("company")}
                    className="mt-5 text-xs font-semibold text-cyan-deep hover:underline"
                  >
                    Edit Info Perusahaan →
                  </button>
                </div>
              </div>

              <div className="consult-card p-7">
                <h2 className="font-display text-lg font-bold text-navy-corporate">
                  Profil Perusahaan Aktif
                </h2>
                <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Nama Perusahaan
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-900">
                      {cms.company.companyName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Jam Operasional
                    </dt>
                    <dd className="mt-1 text-sm text-slate-800">
                      {cms.company.hours}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Telepon / WhatsApp
                    </dt>
                    <dd className="mt-1 text-sm text-slate-800">
                      {cms.company.phone} (WA: {cms.company.whatsappNumber})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Alamat Kantor
                    </dt>
                    <dd className="mt-1 text-sm text-slate-800">
                      {cms.company.address}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          ) : null}

          {/* TAB 2: INFORMASI PERUSAHAAN */}
          {activeTab === "company" ? (
            <form
              onSubmit={handleSaveCompany}
              className="consult-card space-y-6 p-8"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-navy-corporate">
                  Pengaturan Informasi Perusahaan
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Perubahan di sini otomatis memperbarui Topbar, Footer, dan
                  halaman Hubungi Kami secara langsung.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Nama Perusahaan
                  </label>
                  <input
                    type="text"
                    required
                    value={companyForm.companyName}
                    onChange={(e) =>
                      setCompanyForm((p) => ({
                        ...p,
                        companyName: e.target.value,
                      }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Nama Brand
                  </label>
                  <input
                    type="text"
                    required
                    value={companyForm.brandName}
                    onChange={(e) =>
                      setCompanyForm((p) => ({
                        ...p,
                        brandName: e.target.value,
                      }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-slate-800">
                    Tagline Perusahaan
                  </label>
                  <input
                    type="text"
                    required
                    value={companyForm.tagline}
                    onChange={(e) =>
                      setCompanyForm((p) => ({ ...p, tagline: e.target.value }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-slate-800">
                    Deskripsi Singkat (Footer &amp; SEO)
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={companyForm.description}
                    onChange={(e) =>
                      setCompanyForm((p) => ({
                        ...p,
                        description: e.target.value,
                      }))
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-ice-surface/50 p-3.5 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Email Resmi
                  </label>
                  <input
                    type="email"
                    required
                    value={companyForm.email}
                    onChange={(e) =>
                      setCompanyForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    URL Website
                  </label>
                  <input
                    type="url"
                    required
                    value={companyForm.siteUrl}
                    onChange={(e) =>
                      setCompanyForm((p) => ({ ...p, siteUrl: e.target.value }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Nomor Telepon Tampil
                  </label>
                  <input
                    type="text"
                    required
                    value={companyForm.phone}
                    onChange={(e) =>
                      setCompanyForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Nomor WhatsApp (Format 628xxx)
                  </label>
                  <input
                    type="text"
                    required
                    value={companyForm.whatsappNumber}
                    onChange={(e) =>
                      setCompanyForm((p) => ({
                        ...p,
                        whatsappNumber: e.target.value,
                      }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-slate-800">
                    Jam Operasional
                  </label>
                  <input
                    type="text"
                    required
                    value={companyForm.hours}
                    onChange={(e) =>
                      setCompanyForm((p) => ({ ...p, hours: e.target.value }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-slate-800">
                    Alamat Kantor Lengkap
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={companyForm.address}
                    onChange={(e) =>
                      setCompanyForm((p) => ({ ...p, address: e.target.value }))
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-ice-surface/50 p-3.5 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white transition-colors hover:bg-cyan-deep disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                {saving ? "Menyimpan..." : "Simpan Informasi Perusahaan"}
              </button>
            </form>
          ) : null}

          {/* TAB 3: GOOGLE ANALYTICS */}
          {activeTab === "analytics" ? (
            <form
              onSubmit={handleSaveAnalytics}
              className="consult-card max-w-2xl space-y-6 p-8"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-navy-corporate">
                  Integrasi Google Analytics 4 (GA4)
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Masukkan Measurement ID GA4 Anda untuk memantau kunjungan,
                  halaman populer, dan konversi prospek secara otomatis di
                  seluruh halaman publik.
                </p>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-ice-surface p-4">
                <div>
                  <p className="text-sm font-semibold text-navy-corporate">
                    Aktifkan Pelacakan Google Analytics
                  </p>
                  <p className="text-xs text-slate-500">
                    Script gtag.js hanya dimuat jika aktif dan Measurement ID
                    terisi.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsForm.gaEnabled}
                  onChange={(e) =>
                    setAnalyticsForm((p) => ({
                      ...p,
                      gaEnabled: e.target.checked,
                    }))
                  }
                  className="h-5 w-5 accent-navy-corporate"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  GA4 Measurement ID
                </label>
                <input
                  type="text"
                  placeholder="G-XXXXXXXXXX"
                  value={analyticsForm.gaMeasurementId}
                  onChange={(e) =>
                    setAnalyticsForm((p) => ({
                      ...p,
                      gaMeasurementId: e.target.value,
                    }))
                  }
                  className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 font-mono text-sm uppercase focus:border-cyan-deep focus:bg-white focus:outline-none"
                />
                <p className="mt-2 text-xs text-slate-500">
                  Dapatkan di Google Analytics → Admin → Data Streams → Web →
                  Measurement ID.
                </p>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white transition-colors hover:bg-cyan-deep disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                {saving ? "Menyimpan..." : "Simpan Pengaturan GA4"}
              </button>
            </form>
          ) : null}

          {/* TAB 4: KELOLA BERITA */}
          {activeTab === "news" ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-navy-corporate">
                    Daftar Berita &amp; Artikel ({cms.news.length})
                  </h2>
                  <p className="text-sm text-slate-600">
                    Tambah, ubah, atau hapus artikel yang tampil di halaman{" "}
                    <code>/berita</code> dan Beranda.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewNewsEditor}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-navy-corporate px-5 text-sm font-semibold text-white transition-colors hover:bg-cyan-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Tambah Berita
                </button>
              </div>

              {showNewsForm ? (
                <form
                  onSubmit={handleSaveNews}
                  className="consult-card space-y-5 p-7"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h3 className="font-display text-lg font-bold text-navy-corporate">
                      {editingNewsSlug ? "Edit Artikel Berita" : "Tambah Artikel Berita Baru"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowNewsForm(false)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-slate-800">
                        Judul Artikel
                      </label>
                      <input
                        type="text"
                        required
                        value={newsForm.title}
                        onChange={(e) => {
                          const title = e.target.value;
                          setNewsForm((p) => ({
                            ...p,
                            title,
                            slug: editingNewsSlug ? p.slug : slugify(title),
                          }));
                        }}
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Slug URL
                      </label>
                      <input
                        type="text"
                        required
                        value={newsForm.slug}
                        onChange={(e) =>
                          setNewsForm((p) => ({ ...p, slug: e.target.value }))
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 font-mono text-xs focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Kategori
                      </label>
                      <select
                        value={newsForm.category}
                        onChange={(e) =>
                          setNewsForm((p) => ({
                            ...p,
                            category: e.target.value as NewsArticle["category"],
                          }))
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      >
                        {NEWS_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Tanggal Publikasi
                      </label>
                      <input
                        type="text"
                        required
                        value={newsForm.publishedAt}
                        onChange={(e) =>
                          setNewsForm((p) => ({
                            ...p,
                            publishedAt: e.target.value,
                          }))
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Penulis
                      </label>
                      <input
                        type="text"
                        required
                        value={newsForm.author}
                        onChange={(e) =>
                          setNewsForm((p) => ({ ...p, author: e.target.value }))
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="block text-sm font-semibold text-slate-800">
                          Feature Image Berita (Opsional)
                        </label>
                        <span className="text-xs text-slate-500">
                          JPG, PNG, WebP · Rasio 16:9 · Maks. 5 MB
                        </span>
                      </div>

                      {newsForm.featuredImage ? (
                        <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white">
                          <div className="relative aspect-[16/9] max-h-60 w-full bg-slate-100">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={newsForm.featuredImage}
                              alt="Preview Feature Image"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-2.5">
                            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-ice-surface px-3 py-1.5 text-xs font-semibold text-navy-corporate hover:bg-navy-corporate hover:text-white">
                              <Upload className="h-3.5 w-3.5" />
                              {uploadingNewsImage ? "Mengunggah..." : "Ganti Gambar"}
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                disabled={uploadingNewsImage}
                                onChange={(e) => {
                                  handleUploadNewsImage(e.target.files);
                                  e.target.value = "";
                                }}
                                className="hidden"
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() =>
                                setNewsForm((p) => ({ ...p, featuredImage: "" }))
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-600 hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Hapus Gambar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-ice-surface/60 px-4 py-5 text-center transition-colors hover:border-cyan-deep hover:bg-ice-surface">
                          <Upload className="h-5 w-5 text-cyan-deep" aria-hidden="true" />
                          <span className="mt-1.5 text-sm font-semibold text-navy-corporate">
                            {uploadingNewsImage
                              ? "Mengunggah feature image..."
                              : "Pilih Feature Image untuk Artikel"}
                          </span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            disabled={uploadingNewsImage}
                            onChange={(e) => {
                              handleUploadNewsImage(e.target.files);
                              e.target.value = "";
                            }}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-slate-800">
                        Ringkasan (Excerpt)
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={newsForm.excerpt}
                        onChange={(e) =>
                          setNewsForm((p) => ({ ...p, excerpt: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-ice-surface/50 p-3.5 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-slate-800">
                        Poin Utama (1 poin per baris)
                      </label>
                      <textarea
                        rows={3}
                        value={newsForm.keyTakeawaysText}
                        onChange={(e) =>
                          setNewsForm((p) => ({
                            ...p,
                            keyTakeawaysText: e.target.value,
                          }))
                        }
                        placeholder="Poin utama pertama&#10;Poin utama kedua"
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-ice-surface/50 p-3.5 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-slate-800">
                        Subjudul Bagian Konten
                      </label>
                      <input
                        type="text"
                        required
                        value={newsForm.sectionHeading}
                        onChange={(e) =>
                          setNewsForm((p) => ({
                            ...p,
                            sectionHeading: e.target.value,
                          }))
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-slate-800">
                        Isi Artikel (pisahkan paragraf dengan baris kosong)
                      </label>
                      <textarea
                        rows={5}
                        required
                        value={newsForm.sectionParagraphsText}
                        onChange={(e) =>
                          setNewsForm((p) => ({
                            ...p,
                            sectionParagraphsText: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-ice-surface/50 p-3.5 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 sm:col-span-2">
                      <input
                        type="checkbox"
                        checked={newsForm.featured}
                        onChange={(e) =>
                          setNewsForm((p) => ({
                            ...p,
                            featured: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 accent-navy-corporate"
                      />
                      Jadikan Artikel Pilihan (Featured) di bagian atas /berita
                    </label>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white hover:bg-cyan-deep disabled:opacity-60"
                    >
                      <Save className="h-4 w-4" aria-hidden="true" />
                      {saving ? "Menyimpan..." : "Simpan Artikel"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNewsForm(false)}
                      className="inline-flex h-11 items-center rounded-lg border border-slate-200 px-5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="space-y-4">
                {cms.news.map((article) => (
                  <div
                    key={article.slug}
                    className="consult-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-ice-surface px-2.5 py-0.5 text-xs font-semibold text-cyan-deep">
                          {article.category}
                        </span>
                        {article.featured ? (
                          <span className="rounded-md bg-navy-corporate px-2.5 py-0.5 text-xs font-semibold text-cyan-electric">
                            Pilihan
                          </span>
                        ) : null}
                        <span className="text-xs text-slate-500">
                          {article.publishedAt}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-base font-bold text-navy-corporate">
                        {article.title}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                        /berita/{article.slug}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <Link
                        href={`/berita/${article.slug}`}
                        target="_blank"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:border-navy-corporate hover:text-navy-corporate"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Lihat
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEditNewsEditor(article)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ice-surface px-3 text-xs font-semibold text-navy-corporate hover:bg-navy-corporate hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteNews(article.slug, article.title)
                        }
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-rose-50 px-3 text-xs font-semibold text-rose-700 hover:bg-rose-600 hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* TAB 5: KELOLA PORTOFOLIO */}
          {activeTab === "portfolio" ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-navy-corporate">
                    Daftar Portofolio &amp; Studi Kasus ({cms.portfolio.length})
                  </h2>
                  <p className="text-sm text-slate-600">
                    Kelola proyek yang ditampilkan di halaman{" "}
                    <code>/portofolio</code>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openNewPortfolioEditor}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-navy-corporate px-5 text-sm font-semibold text-white transition-colors hover:bg-cyan-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Tambah Proyek
                </button>
              </div>

              {showPortfolioForm ? (
                <form
                  onSubmit={handleSavePortfolio}
                  className="consult-card space-y-5 p-7"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h3 className="font-display text-lg font-bold text-navy-corporate">
                      {portfolioForm.id ? "Edit Proyek Portofolio" : "Tambah Proyek Portofolio"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowPortfolioForm(false)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-slate-800">
                        Judul Proyek
                      </label>
                      <input
                        type="text"
                        required
                        value={portfolioForm.title}
                        onChange={(e) =>
                          setPortfolioForm((p) => ({
                            ...p,
                            title: e.target.value,
                          }))
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Kategori
                      </label>
                      <select
                        value={portfolioForm.category}
                        onChange={(e) => {
                          const cat = e.target
                            .value as PortfolioProject["category"];
                          setPortfolioForm((p) => ({
                            ...p,
                            category: cat,
                            tag: cat,
                          }));
                        }}
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      >
                        {PORTFOLIO_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-800">
                        Label / Tag Kartu
                      </label>
                      <input
                        type="text"
                        required
                        value={portfolioForm.tag}
                        onChange={(e) =>
                          setPortfolioForm((p) => ({
                            ...p,
                            tag: e.target.value,
                          }))
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-slate-800">
                        Tantangan
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={portfolioForm.challenge}
                        onChange={(e) =>
                          setPortfolioForm((p) => ({
                            ...p,
                            challenge: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-ice-surface/50 p-3.5 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-slate-800">
                        Solusi
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={portfolioForm.solution}
                        onChange={(e) =>
                          setPortfolioForm((p) => ({
                            ...p,
                            solution: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-ice-surface/50 p-3.5 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-slate-800">
                        Dampak
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={portfolioForm.impact}
                        onChange={(e) =>
                          setPortfolioForm((p) => ({
                            ...p,
                            impact: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-ice-surface/50 p-3.5 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                      />
                    </div>

                    {/* Multi-Image Upload & Reorder */}
                    <div className="sm:col-span-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="block text-sm font-semibold text-slate-800">
                          Galeri Gambar Proyek (Slider Manual — Maks. 12 Gambar)
                        </label>
                        <span className="text-xs text-slate-500">
                          JPG, PNG, WebP · Maks. 5 MB/gambar
                        </span>
                      </div>

                      <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-ice-surface/60 px-4 py-6 text-center transition-colors hover:border-cyan-deep hover:bg-ice-surface">
                        <Upload
                          className="h-6 w-6 text-cyan-deep"
                          aria-hidden="true"
                        />
                        <span className="mt-2 text-sm font-semibold text-navy-corporate">
                          {uploadingImages
                            ? "Mengunggah gambar..."
                            : "Pilih 1 atau lebih gambar untuk diunggah"}
                        </span>
                        <span className="mt-0.5 text-xs text-slate-500">
                          Anda bisa memilih banyak file sekaligus
                        </span>
                        <input
                          type="file"
                          multiple
                          accept="image/jpeg,image/png,image/webp"
                          disabled={uploadingImages}
                          onChange={(e) => {
                            handleUploadPortfolioImages(e.target.files);
                            e.target.value = "";
                          }}
                          className="hidden"
                        />
                      </label>

                      {portfolioForm.images && portfolioForm.images.length > 0 ? (
                        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                          {portfolioForm.images.map((imgUrl, idx) => (
                            <div
                              key={`${imgUrl}-${idx}`}
                              className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white"
                            >
                              <div className="relative aspect-[16/10] w-full bg-slate-100">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={imgUrl}
                                  alt={`Slide ${idx + 1}`}
                                  className="h-full w-full object-cover"
                                />
                                <span className="absolute left-1.5 top-1.5 rounded bg-navy-deep/85 px-1.5 py-0.5 text-[10px] font-bold text-cyan-electric">
                                  #{idx + 1}
                                </span>
                              </div>
                              <div className="flex items-center justify-between gap-1 border-t border-slate-100 px-2 py-1.5">
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={idx === 0}
                                    onClick={() => movePortfolioImage(idx, -1)}
                                    title="Geser kiri"
                                    className="rounded p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                                  >
                                    <ChevronLeft className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={
                                      idx === (portfolioForm.images?.length || 1) - 1
                                    }
                                    onClick={() => movePortfolioImage(idx, 1)}
                                    title="Geser kanan"
                                    className="rounded p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                                  >
                                    <ChevronRight className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removePortfolioImage(idx)}
                                  title="Hapus gambar"
                                  className="rounded p-1 text-rose-600 hover:bg-rose-50"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white hover:bg-cyan-deep disabled:opacity-60"
                    >
                      <Save className="h-4 w-4" aria-hidden="true" />
                      {saving ? "Menyimpan..." : "Simpan Proyek"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPortfolioForm(false)}
                      className="inline-flex h-11 items-center rounded-lg border border-slate-200 px-5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              ) : null}

              <div className="grid gap-5 md:grid-cols-2">
                {cms.portfolio.map((project) => (
                  <div
                    key={project.id}
                    className="consult-card flex flex-col justify-between p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-ice-surface px-2.5 py-1 text-xs font-semibold text-cyan-deep">
                          {project.tag}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                          <ImageIcon className="h-3.5 w-3.5 text-cyan-deep" aria-hidden="true" />
                          {project.images?.length || 0} gambar
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-navy-corporate">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                        {project.challenge}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => openEditPortfolioEditor(project)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ice-surface px-3.5 text-xs font-semibold text-navy-corporate hover:bg-navy-corporate hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleDeletePortfolio(project.id, project.title)
                        }
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-rose-50 px-3.5 text-xs font-semibold text-rose-700 hover:bg-rose-600 hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* TAB 6: AKUN ADMIN */}
          {activeTab === "account" ? (
            <form
              onSubmit={handleSaveAccount}
              className="consult-card max-w-2xl space-y-6 p-8"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-navy-corporate">
                  Pengaturan Akun Admin (MySQL)
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Email dan password admin tersimpan terenkripsi (scrypt) di
                  tabel <code>admin_users</code> MySQL.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Nama Admin
                  </label>
                  <input
                    type="text"
                    required
                    value={accountForm.name}
                    onChange={(e) =>
                      setAccountForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Email Login Admin
                  </label>
                  <input
                    type="email"
                    required
                    value={accountForm.email}
                    onChange={(e) =>
                      setAccountForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Password Saat Ini (Wajib untuk Konfirmasi)
                  </label>
                  <input
                    type="password"
                    required
                    value={accountForm.currentPassword}
                    onChange={(e) =>
                      setAccountForm((p) => ({
                        ...p,
                        currentPassword: e.target.value,
                      }))
                    }
                    placeholder="Masukkan password saat ini"
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Password Baru (Opsional — kosongkan jika tidak diubah)
                  </label>
                  <input
                    type="password"
                    value={accountForm.newPassword}
                    onChange={(e) =>
                      setAccountForm((p) => ({
                        ...p,
                        newPassword: e.target.value,
                      }))
                    }
                    placeholder="Minimal 8 karakter"
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/50 px-4 text-sm focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white transition-colors hover:bg-cyan-deep disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                {saving ? "Menyimpan..." : "Simpan Perubahan Akun"}
              </button>
            </form>
          ) : null}
        </div>
      </div>
    </div>
  );
}

