import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { PageTransition } from "@/components/dashboard/page-transition"
import { ThemeToggle } from "@/components/theme-toggle"

export const metadata = {
  title: "Dashboard · HIT Teachers",
  description: "Teacher dashboard (frontend-first)",
}

export default function DashboardLayout({ children }) {
  return (
    <SidebarProvider>
      <div className="relative flex min-h-svh w-full bg-background">
        <DashboardSidebar />
        <SidebarInset className="flex flex-1 flex-col relative">
          {/* Blur background pattern */}
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(239,68,68,0.08),transparent_50%)] blur-3xl" />
          <header className="relative z-10 flex items-center justify-between gap-3 border-b border-border bg-background/80 backdrop-blur-sm px-4 py-3 md:px-6">
            <div className="flex items-center gap-3">
              <div className="h-9 w-1 rounded-full bg-primary" />
              <div className="leading-tight">
                <div className="text-sm text-muted-foreground">Teacher workspace</div>
                <div className="font-semibold tracking-tight text-foreground">Dashboard</div>
              </div>
            </div>
            <ThemeToggle />
          </header>

          <main className="relative z-10 flex-1 p-4 md:p-6">
            <PageTransition>{children}</PageTransition>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

