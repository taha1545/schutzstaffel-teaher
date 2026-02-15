"use client"

import { useState, useEffect, useMemo } from "react"
import { Trophy, Medal, Award, Loader2 } from "lucide-react"
import { getRanking } from "@/services/userService"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge as BadgeComponent } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

//
export default function RanksPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 15 })

  useEffect(() => {
    fetchRanking(currentPage)
  }, [currentPage])

  const fetchRanking = async (page) => {
    try {
      setLoading(true)
      const data = await getRanking(page)
      setUsers(data.users || [])
      if (data.pagination) setPagination(data.pagination)
    } catch (err) {

    } finally {
      setLoading(false)
    }
  }

  const leaderboard = useMemo(() => {
    return users.map((user, idx) => ({
      ...user,
      rank: (currentPage - 1) * pagination.limit + idx + 1,
    }))
  }, [users, currentPage, pagination.limit])

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy className="size-5 text-yellow-500" />
    if (rank === 2) return <Medal className="size-5 text-gray-400" />
    if (rank === 3) return <Award className="size-5 text-amber-600" />
    return null
  }

  const getRankBadge = (rank) => {
    if (rank === 1) return <BadgeComponent className="bg-yellow-500 text-white border-0">Gold</BadgeComponent>
    if (rank === 2) return <BadgeComponent className="bg-gray-400 text-white border-0">Silver</BadgeComponent>
    if (rank === 3) return <BadgeComponent className="bg-amber-600 text-white border-0">Bronze</BadgeComponent>
    return null
  }

  return (
    <div className="space-y-6 relative z-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Ranks</h1>
        <p className="text-sm text-muted-foreground">
          Leaderboard sorted by XP and achievements
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card backdrop-blur-xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow className="border-border bg-background/50 hover:bg-background/50">
                  <TableHead className="w-[100px] text-foreground font-bold">Rank</TableHead>
                  <TableHead className="text-foreground font-bold">Student</TableHead>
                  <TableHead className="text-foreground font-bold">Grade</TableHead>
                  <TableHead className="text-center text-foreground font-bold">XP</TableHead>
                  <TableHead className="text-center text-foreground font-bold">Level</TableHead>
                  <TableHead className="text-center text-foreground font-bold">Streak</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaderboard.map((user, index) => {
                  const isTopThree = user.rank <= 3
                  return (
                    <TableRow
                      key={user.id}
                      className={`border-border transition-colors hover:bg-background/70 ${isTopThree ? "bg-primary/10" : ""}`}
                      style={{ animation: `fadeInLeft 0.3s ease-out ${index * 0.05}s both` }}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getRankIcon(user.rank)}
                          <span className="font-bold text-foreground">#{user.rank}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">{user.fullName}</span>
                          {isTopThree && getRankBadge(user.rank)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <BadgeComponent variant="outline" className="border-primary/30 text-primary bg-primary/10">
                          {user.grade}
                        </BadgeComponent>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-bold text-primary text-lg">{user.xpPoints}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <BadgeComponent variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                          {user.level}
                        </BadgeComponent>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-muted-foreground font-medium">{user.currentStreak}</span>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-between border-t border-border bg-background/30 px-6 py-4">
                <p className="text-sm text-muted-foreground">
                  Page {currentPage} of {pagination.pages} • {pagination.total} total users
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1 || loading}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.min(pagination.pages, p + 1))}
                    disabled={currentPage === pagination.pages || loading}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
