import { getCurrentUser, isSuperAdmin } from "@/lib/verifyAdmin";
import { redirect } from "next/navigation";
import Sidebar from "./sidebar";

type IAdminProps = {
  children: React.ReactNode;
};

const AdminLayout = async ({ children }: IAdminProps) => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }
  if (user.isAdmin !== true && !isSuperAdmin(user)) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />

      <main className="min-w-0 flex-1 p-3 sm:p-4 lg:p-6">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;