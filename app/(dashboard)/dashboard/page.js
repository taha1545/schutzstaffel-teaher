"use client"

import { useEffect, useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Users, Target, CheckCircle2, Clock, AlertCircle, TrendingUp, Award } from "lucide-react"
import { getDashboardData, getRankingWeekly, getLatestTasks, upcomingDeadlines } from "@/services/dashboardService"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
//
function StatCard({ label, value, hint, icon: Icon, color = "blue" }) {
  const colorClasses = {
    blue: "border-primary/30 text-primary",
    red: "border-destructive/30 text-destructive",
  }
  const iconColorClasses = {
    blue: "text-primary",
    red: "text-destructive",
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-border bg-card backdrop-blur-xl ${colorClasses[color]} p-5 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02]`}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />
      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {Icon && <Icon className={`size-5 ${iconColorClasses[color]}`} />}
            <div className="text-sm font-medium text-muted-foreground">{label}</div>
          </div>
          <div className="text-3xl font-bold text-foreground">{value}</div>
          {hint && <div className="mt-2 text-xs text-muted-foreground">{hint}</div>}
        </div>
      </div>
    </div>
  )
}

export default function DashboardHomePage() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ totalGoals: 0, totalStudents: 0, totalTasksPending: 0, totalTasksCompleted: 0 })
  const [recentTasks, setRecentTasks] = useState([])
  const [topStudents, setTopStudents] = useState([])
  const [upcomingDeadlinesState, setUpcomingDeadlinesState] = useState([])

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true)
        const [dashRes, rankingRes, latestRes, upcomingRes] = await Promise.all([
          getDashboardData(),
          getRankingWeekly(),
          getLatestTasks(),
          upcomingDeadlines(),
        ])

        const dashData = dashRes?.data || dashRes
        setStats({
          totalGoals: dashData.totalGoals ?? 0,
          totalStudents: dashData.totalStudents ?? 0,
          totalTasksPending: dashData.totalTasksPending ?? 0,
          totalTasksCompleted: dashData.totalTasksCompleted ?? 0,
        })

        const rankings = rankingRes?.users || rankingRes?.data?.users || []
        setTopStudents(rankings.slice(0, 3))

        const latest = latestRes?.tasks || latestRes?.data?.tasks || []
        setRecentTasks(latest.slice(0, 5))

        const upcoming = upcomingRes?.tasks || upcomingRes?.data?.tasks || []
        setUpcomingDeadlinesState(upcoming.slice(0, 5))
      } catch (err) {
        console.error("Dashboard fetch error:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchAll()
  }, [])

  const completionRate = (() => {
    const totalAssigned = stats.totalTasksCompleted + stats.totalTasksPending
    return totalAssigned > 0 ? Math.round((stats.totalTasksCompleted / totalAssigned) * 100) : 0
  })()

  return (
    <div className="space-y-6 relative z-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm text-muted-foreground">Welcome back, Sara Benali</div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard Overview</h1>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Students"
          value={stats.totalStudents}
          hint="Active students enrolled"
          icon={Users}
          color="blue"
        />
        <StatCard
          label="Active Goals"
          value={stats.totalGoals}
          hint="Learning goals in progress"
          icon={Target}
          color="blue"
        />
        <StatCard
          label="Tasks Completed"
          value={stats.totalTasksCompleted}
          hint={`${completionRate}% completion rate`}
          icon={CheckCircle2}
          color="blue"
        />
        <StatCard
          label="Tasks Pending"
          value={stats.totalTasksPending}
          hint="Awaiting completion"
          icon={Clock}
          color="red"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-2xl border border-border bg-card backdrop-blur-xl p-6 shadow-lg">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Recent Activity</h2>
          <div className="space-y-3">
            {recentTasks.length > 0 ? (
              recentTasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="flex items-center justify-between rounded-lg border border-border bg-background/50 backdrop-blur-sm p-3 transition-all hover:bg-background/70"
                >
                  <div className="flex-1">
                    <div className="font-medium text-foreground">{task.title}</div>
                    <div className="text-sm text-muted-foreground">{task.description}</div>
                    <div className="mt-1 text-xs text-muted-foreground" suppressHydrationWarning>
                      {task.deadline ? format(new Date(task.deadline), "MMM d, h:mm a") : "No deadline"}
                    </div>
                  </div>
                  <Badge className={"bg-muted text-muted-foreground border"}>
                    Task
                  </Badge>
                </motion.div>
              ))
            ) : (
              <div className="py-8 text-center text-muted-foreground">No recent activity</div>
            )}
          </div>
        </div>

        {/* Top Performers */}
        <div className="rounded-2xl border border-border bg-card backdrop-blur-xl p-6 shadow-lg">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
            <Award className="size-5 text-primary" />
            Top Performers This Week
          </h2>
          <div className="space-y-3">
            {topStudents.map((student, index) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.1 }}
                className={`flex items-center justify-between rounded-lg border border-border bg-background/50 backdrop-blur-sm p-4 transition-all hover:bg-background/70 ${index === 0 ? "border-primary/30" : ""
                  }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex size-10 items-center justify-center rounded-full font-bold text-white shadow-md ${index === 0 ? "bg-primary" : index === 1 ? "bg-muted" : "bg-amber-600"
                    }`}>
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{student.fullName}</div>
                    <div className="text-sm text-muted-foreground">{student.grade}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-foreground">{student.xpPoints ?? student.xp ?? 0} XP</div>
                  <div className="text-xs text-muted-foreground">{student.completedCount ?? student.completed ?? 0} tasks</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="rounded-2xl border border-border bg-card backdrop-blur-xl p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Upcoming Deadlines</h2>
        <div className="space-y-3">
          {upcomingDeadlinesState.length > 0 ? (
            upcomingDeadlinesState.map((task, index) => {
              const goalDomain = task.goal?.domain || null
              const daysUntil = Math.ceil(
                (new Date(task.deadline) - new Date()) / (1000 * 60 * 60 * 24)
              )
              const isUrgent = daysUntil <= 2

              return (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className={`flex items-center justify-between rounded-lg border border-border bg-background/50 backdrop-blur-sm p-4 transition-all hover:bg-background/70 ${isUrgent ? "border-destructive/30 bg-destructive/5" : ""
                    }`}
                >
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">{task.title}</div>
                    <div className="text-sm text-muted-foreground">{task.description}</div>
                    {goalDomain && (
                      <Badge variant="outline" className="mt-2 border-primary/30 text-primary">
                        {goalDomain}
                      </Badge>
                    )}
                  </div>
                  <div className={`text-right font-semibold ${isUrgent ? "text-destructive" : "text-muted-foreground"}`}>
                    <div>
                      {daysUntil === 0 ? "Today" : daysUntil === 1 ? "Tomorrow" : `${daysUntil} days`}
                    </div>
                    <div className="text-xs font-normal" suppressHydrationWarning>
                      {format(new Date(task.deadline), "MMM d, yyyy")}
                    </div>
                  </div>
                </motion.div>
              )
            })
          ) : (
            <div className="py-8 text-center text-muted-foreground">No upcoming deadlines</div>
          )}
        </div>
      </div>
    </div>
  )
}
