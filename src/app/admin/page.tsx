import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminCredentials, getAdminSession } from "@/lib/admin-auth";
import { getCmsData } from "@/lib/cms-store";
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

  const data = await getCmsData();
  const { isDefaultPassword } = getAdminCredentials();

  return (
    <AdminDashboard
      initialData={data}
      adminUsername={session.sub}
      isDefaultPassword={isDefaultPassword}
    />
  );
}

