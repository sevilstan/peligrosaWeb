import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminNav from "@/components/admin/AdminNav";
import { ADMIN_COOKIE } from "@/lib/api/server";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!(await cookies()).get(ADMIN_COOKIE)) redirect("/admin/login");
  return (
    <div>
      <AdminNav />
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
