import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebarNav } from "@/components/admin/admin-sidebar-nav";
import { Logo } from "@/components/shared/logo";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
        <Sidebar className="bg-card border-r">
            <div className="flex h-full flex-col">
                <div className="p-4 border-b">
                    <Logo />
                </div>
                <div className="flex-1 overflow-y-auto">
                    <AdminSidebarNav />
                </div>
            </div>
        </Sidebar>
        <div className="min-h-screen">
            <SidebarInset>
                <AdminHeader />
                <main className="p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </SidebarInset>
        </div>
    </SidebarProvider>
  );
}
