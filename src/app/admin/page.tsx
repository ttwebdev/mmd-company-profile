import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import { getCmsData } from "@/lib/cms-store";
import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin CMS Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [data, adminUser] = await Promise.all([
    getCmsData(),
    prisma.adminUser.findUnique({
      where: { id: session.uid },
      select: { id: true, email: true, name: true, role: true },
    }),
  ]);

  if (!adminUser) {
    redirect("/admin/login");
  }

  return (
    <AdminDashboard
      initialData={data}
      adminUser={adminUser}
    />
  );
}
