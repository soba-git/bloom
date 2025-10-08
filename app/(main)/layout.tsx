import Sidebar from "@/components/sidebar/Sidebar";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const { userId } = await auth();
  if (!userId) {
    redirect("/");
  }
  return (
    <div className="min-h-dvh flex">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6">
        {children}
      </main>
    </div>
  );
}


