"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Bell,
  BadgeCheck,
  Contact,
  LayoutDashboard,
  LogOut,
  Settings,
  Target,
  Trophy,
  Users,
  ClipboardList,
  Notebook,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { Happy_Monkey } from "next/font/google"
import Logo from "@/components/logo"
//
const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Goals", href: "/goals", icon: Target },
  { title: "Tasks", href: "/tasks", icon: ClipboardList },
  { title: "Users", href: "/users", icon: Users },
  { title: "Ranks", href: "/ranks", icon: Trophy },
  { title: "Badges", href: "/badges", icon: BadgeCheck },
  { title: "Contact", href: "/contact", icon: Contact },
  { title: "Notes", href: "/notes", icon: Notebook },
  { title: "Settings", href: "/settings", icon: Settings },
]

function isActiveRoute(pathname, href) {
  if (!pathname) return false
  if (href === "/dashboard") return pathname === "/dashboard"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function DashboardSidebar() {
  //
  const pathname = usePathname()
  const router = useRouter()
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  //
  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      localStorage.removeItem('token')
      router.push('/')
      //
    } catch (error) {
      console.error('Logout failed:', error)
      setIsLoggingOut(false)
    }
  }

  return (
    <Sidebar variant="floating" collapsible="icon" className="border-sidebar-border bg-sidebar/80 backdrop-blur-sm">
      <SidebarHeader
        className={cn(
          "flex md:pt-3.5",
          isCollapsed
            ? "flex-row items-center justify-between gap-y-4 md:flex-col md:items-start md:justify-start"
            : "flex-row items-center justify-between"
        )}
      >
        <div className="flex items-center gap-2">
          <Link href="/dashboard" className="flex items-center">
            <span className="relative grid size-10 place-items-center">
              <Logo size={35}  />
            </span>
          </Link>
          {!isCollapsed && (
            <Link href="/notifications" className="relative">
              <Button variant="ghost" size="icon" className=" h-9 w-9 rounded-full hover:bg-sidebar-accent">
                <Bell className="size-5 text-primary " />
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
                  3
                </span>
              </Button>
            </Link>
          )}
        </div>

        <motion.div
          key={isCollapsed ? "header-collapsed" : "header-expanded"}
          className={cn(
            "flex items-center gap-2",
            isCollapsed ? "flex-row md:flex-col-reverse" : "flex-row"
          )}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {isCollapsed && (
            <Link href="/notifications" className="relative">
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-sidebar-accent">
                <Bell className="size-5 text-primary" />
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
                  3
                </span>
              </Button>
            </Link>
          )}
          <SidebarTrigger />
        </motion.div>
      </SidebarHeader>

      <SidebarSeparator className="opacity-60" />

      <SidebarContent className="gap-2 px-2 py-3">
        <SidebarMenu>
          {navItems.map((item) => {
            const active = isActiveRoute(pathname, item.href)
            const Icon = item.icon

            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
              >
                <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={active}
                    tooltip={item.title}
                    className={cn(
                      "rounded-xl text-sidebar-foreground hover:bg-sidebar-accent",
                      active &&
                      "bg-sidebar-accent text-sidebar-accent-foreground border-l-4 border-primary font-semibold"
                    )}
                  >
                    <Link href={item.href} className="flex items-center gap-2">
                      <Icon className={cn("size-4", active ? "text-primary" : "text-muted-foreground")} />
                      <span className="truncate">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </motion.div>
            )
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarSeparator className="opacity-60" />

      <SidebarFooter className="px-2 py-4">
        <Dialog>
          <DialogTrigger asChild>
            <SidebarMenuButton
              tooltip="Logout"
              className="rounded-xl text-muted-foreground hover:bg-destructive/20 hover:text-destructive"
            >
              <LogOut className="size-4" />
              <span>Logout</span>
            </SidebarMenuButton>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md bg-card backdrop-blur-xl border-border space-y-2">
            <DialogHeader>
              <DialogTitle>Confirm Logout</DialogTitle>
              <DialogDescription>
                Are you sure you want to logout? You will need to sign in again to access your account.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex gap-2 sm:flex-row sm:justify-end">
              <DialogTrigger asChild>
                <Button variant="outline" className="border-border">Cancel</Button>
              </DialogTrigger>
              <Button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </SidebarFooter>
    </Sidebar>
  )
}

