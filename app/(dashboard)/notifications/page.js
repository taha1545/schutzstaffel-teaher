"use client"

import { motion } from "framer-motion"
import { Bell, CheckCircle2, Clock, AlertCircle } from "lucide-react"
import { Badge as BadgeComponent } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// Mock notifications
const notifications = [
  {
    id: "n_01",
    type: "info",
    title: "New Login Detected",
    message: "we noticed a new login to your account from an unrecognized device.",
    time: "2 hours ago",
    read: false,
  },
]

const getNotificationIcon = (type) => {
  switch (type) {
    case "success":
      return <CheckCircle2 className="size-5 text-green-400" />
    case "warning":
      return <AlertCircle className="size-5 text-yellow-400" />
    default:
      return <Bell className="size-5 text-primary" />
  }
}

export default function NotificationsPage() {
  //
  const unreadCount = notifications.filter((n) => !n.read).length
  //
  return (
    <div className="space-y-6 relative z-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Notifications</h1>
          <p className="text-sm text-muted-foreground">
            Stay updated with recent activities
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" className="border-border hover:bg-accent">
            Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            className={`group rounded-2xl border border-border bg-card backdrop-blur-xl p-5 shadow-lg transition-all hover:shadow-xl ${notification.read
              ? ""
              : "border-primary/30"
              }`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-foreground">{notification.title}</h3>
                  {!notification.read && (
                    <BadgeComponent className="bg-primary text-primary-foreground text-xs border-0">
                      New
                    </BadgeComponent>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{notification.message}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="size-3" />
                  <span>{notification.time}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {notifications.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card backdrop-blur-xl py-12 shadow-lg">
          <Bell className="size-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No notifications yet</p>
        </div>
      )}
    </div>
  )
}
