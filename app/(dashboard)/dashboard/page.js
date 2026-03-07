"use client"

import { useEffect, useState } from "react"
import { Users, Target, CheckCircle2, Clock } from "lucide-react"
import { getDashboardData, getRankingWeekly, getLatestTasks, upcomingDeadlines } from "@/services/dashboardService"

import StatCard from "./components/StatCard"
import RecentActivity from "./components/RecentActivity"
import TopPerformers from "./components/TopPerformers"
import UpcomingDeadlines from "./components/UpcomingDeadlines"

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
        //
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
          <div className="text-sm text-muted-foreground">Welcome back</div>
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
        <RecentActivity recentTasks={recentTasks} />
        <TopPerformers topStudents={topStudents} />
      </div>

      <UpcomingDeadlines tasks={upcomingDeadlinesState} />
    </div>
  )
}
