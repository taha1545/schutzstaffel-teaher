"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Target, Calendar, Eye, Edit2, Trash2, Plus, Loader2, X } from "lucide-react"
import { getTeacher } from "@/services/teacherService"
import { createGoal, getGoalsByTeacher, updateGoal, deleteGoal } from "@/services/goalService"
import { Badge as BadgeComponent } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
const domainColors = {
  "Language Arts": "bg-primary/20 text-primary border-primary/30",
  Mathematics: "bg-green-900/30 text-green-400 border-green-500/30",
  Science: "bg-purple-900/30 text-purple-400 border-purple-500/30",
  Writing: "bg-orange-900/30 text-orange-400 border-orange-500/30",
  History: "bg-destructive/20 text-destructive border-destructive/30",
}

export default function GoalsPage() {
  // State
  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(true)
  const [teacherId, setTeacherId] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 15 })

  // Modals
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState(null)

  // Forms
  const [goalForm, setGoalForm] = useState({ name: "", description: "", domain: "", duration: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState({ text: "", type: "info" })

  const notify = (text, type = "info") => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: "", type: "info" }), 4000)
  }

  // Fetch teacher and goals
  useEffect(() => {
    const fetchTeacherAndGoals = async () => {
      try {
        setLoading(true)
        // Get current teacher
        const teacherData = await getTeacher()
        const teacher = teacherData.teacher;
        setTeacherId(teacher.id)

        // Get goals by teacher
        const goalsData = await getGoalsByTeacher(teacher.id, currentPage)
        setGoals(goalsData.goals || goalsData.data || [])
        if (goalsData.pagination) setPagination(goalsData.pagination)
      } catch (err) {
        console.error("Failed to fetch data:", err)
        notify("Failed to load goals", "error")
      } finally {
        setLoading(false)
      }
    }
    fetchTeacherAndGoals()
  }, [currentPage])

  const handleCreateGoal = async () => {
    if (!goalForm.name || !goalForm.description || !goalForm.domain || goalForm.duration === "" || goalForm.duration === null || goalForm.duration === undefined) {
      return notify("All fields are required", "error")
    }
    setIsSubmitting(true)
    try {
      const durationInt = parseInt(goalForm.duration, 10)
      if (Number.isNaN(durationInt) || durationInt <= 0) {
        notify("Duration must be a positive integer (months)", "error")
        setIsSubmitting(false)
        return
      }
      const payload = { ...goalForm, duration: durationInt }
      await createGoal(payload)
      notify("Goal created successfully!")
      setIsCreateDialogOpen(false)
      setGoalForm({ name: "", description: "", domain: "", duration: "" })
      // Refresh goals
      const goalsData = await getGoalsByTeacher(teacherId, 1)
      setGoals(goalsData.goals || goalsData.data || [])
      if (goalsData.pagination) setPagination(goalsData.pagination)
      setCurrentPage(1)
    } catch (err) {
      console.error("Create error:", err)
      notify(err?.response?.data?.message || "Failed to create goal", "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdateGoal = async () => {
    if (!goalForm.name || !goalForm.description || !goalForm.domain || goalForm.duration === "" || goalForm.duration === null || goalForm.duration === undefined) {
      return notify("All fields are required", "error")
    }
    setIsSubmitting(true)
    try {
      const durationInt = parseInt(goalForm.duration, 10)
      if (Number.isNaN(durationInt) || durationInt <= 0) {
        notify("Duration must be a positive integer (months)", "error")
        setIsSubmitting(false)
        return
      }
      const payload = { ...goalForm, duration: durationInt }
      await updateGoal(selectedGoal.id, payload)
      notify("Goal updated successfully!")
      setIsEditDialogOpen(false)
      setGoalForm({ name: "", description: "", domain: "", duration: "" })
      // Refresh goals
      const goalsData = await getGoalsByTeacher(teacherId, currentPage)
      setGoals(goalsData.goals || goalsData.data || [])
      if (goalsData.pagination) setPagination(goalsData.pagination)
    } catch (err) {
      console.error("Update error:", err)
      notify(err?.response?.data?.message || "Failed to update goal", "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteGoal = async () => {
    setIsSubmitting(true)
    try {
      await deleteGoal(selectedGoal.id)
      notify("Goal deleted successfully!")
      setIsDeleteAlertOpen(false)
      setSelectedGoal(null)
      // Refresh goals
      const goalsData = await getGoalsByTeacher(teacherId, currentPage)
      setGoals(goalsData.goals || goalsData.data || [])
      if (goalsData.pagination) setPagination(goalsData.pagination)
    } catch (err) {
      console.error("Delete error:", err)
      notify(err?.response?.data?.message || "Failed to delete goal", "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6 relative z-10">
      {/* Toast Notification */}
      {message.text && (
        <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-full md:w-auto px-4 py-3 rounded-lg shadow-lg border flex items-center gap-3 animate-in fade-in slide-in-from-top backdrop-blur ${message.type === 'error'
          ? 'bg-destructive/90 border-destructive/30 text-white'
          : 'bg-primary/90 border-primary/30 text-white'
          }`}>
          <span className="text-sm font-medium flex-1">{message.text}</span>
          <button onClick={() => setMessage({ text: "", type: "" })} className="flex-shrink-0 hover:opacity-70">
            <X className="size-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Goals</h1>
          <p className="text-sm text-muted-foreground">
            Manage learning goals and track progress
          </p>
        </div>
        <Button onClick={() => { setGoalForm({ name: "", description: "", domain: "", duration: "" }); setIsCreateDialogOpen(true); }} className="gap-2">
          <Plus className="size-4" /> Create Goal
        </Button>
      </div>

      {/* Goals Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="size-8 animate-spin text-primary mb-2" />
          <p className="text-sm text-muted-foreground">Loading goals...</p>
        </div>
      ) : goals.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 rounded-lg border border-border bg-card/50">
          <Target className="size-12 text-muted-foreground mb-2 opacity-50" />
          <p className="text-muted-foreground">No goals yet. Create one to get started!</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card backdrop-blur-xl p-6 shadow-lg transition-all hover:shadow-xl hover:shadow-black/70 hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />

              <div className="relative space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="rounded-xl bg-primary/20 p-3 backdrop-blur-sm border border-primary/20">
                      <Target className="size-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold tracking-tight text-foreground truncate">{goal.name}</h3>
                      <BadgeComponent
                        className={`mt-2 border ${domainColors[goal.domain] || "bg-muted text-muted-foreground border-border"}`}
                      >
                        {goal.domain}
                      </BadgeComponent>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2">
                  {goal.description}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                      <Calendar className="size-3" />
                      <span>{goal.duration} {goal.duration === 1 ? 'month' : 'months'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-primary/30 hover:bg-primary/10 hover:border-primary/50 text-foreground"
                    onClick={() => setSelectedGoal(goal)}
                  >
                    <Eye className="mr-1 size-3" />
                    View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-blue-500/30 hover:bg-blue-500/10 hover:border-blue-500/50 text-blue-500"
                    onClick={() => { setSelectedGoal(goal); setGoalForm({ name: goal.name, description: goal.description, domain: goal.domain, duration: goal.duration }); setIsEditDialogOpen(true); }}
                  >
                    <Edit2 className="mr-1 size-3" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-destructive/30 hover:bg-destructive/10 hover:border-destructive/50 text-destructive"
                    onClick={() => { setSelectedGoal(goal); setIsDeleteAlertOpen(true); }}
                  >
                    <Trash2 className="mr-1 size-3" />
                    Delete
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex items-center justify-between border-t border-border bg-card/50 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {pagination.pages} · {pagination.total} total goals
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1 || loading}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === pagination.pages || loading}
              onClick={() => setCurrentPage(p => Math.min(pagination.pages, p + 1))}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* View Details Dialog */}

      {/* View Details Dialog */}
      <Dialog open={!!selectedGoal && !isEditDialogOpen && !isDeleteAlertOpen} onOpenChange={() => setSelectedGoal(null)}>
        <DialogContent className="max-w-2xl bg-card backdrop-blur-xl border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">{selectedGoal?.name}</DialogTitle>
            <DialogDescription className="text-muted-foreground">{selectedGoal?.description}</DialogDescription>
          </DialogHeader>
          {selectedGoal && (
            <div className="space-y-4 py-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-muted-foreground">Domain</div>
                  <BadgeComponent
                    className={`border ${domainColors[selectedGoal.domain] || "bg-muted text-muted-foreground border-border"}`}
                  >
                    {selectedGoal.domain}
                  </BadgeComponent>
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-medium text-muted-foreground">Duration</div>
                  <div className="flex items-center gap-1 text-foreground">
                    <Calendar className="size-4 text-muted-foreground" />
                    <span>{selectedGoal.duration} {selectedGoal.duration === 1 ? 'month' : 'months'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Goal Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Goal</DialogTitle>
            <DialogDescription>Add a new learning goal for your students</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Goal Name</Label>
              <Input
                placeholder="e.g., Master JavaScript"
                value={goalForm.name}
                onChange={(e) => setGoalForm({ ...goalForm, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input
                placeholder="Brief description of the goal"
                value={goalForm.description}
                onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Domain</Label>
              <Input
                placeholder="e.g., Networking, Mathematics"
                value={goalForm.domain}
                onChange={(e) => setGoalForm({ ...goalForm, domain: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Duration (months)</Label>
              <Input
                type="number"
                min={1}
                step={1}
                placeholder="e.g., 2"
                value={goalForm.duration || ''}
                onChange={(e) => setGoalForm({ ...goalForm, duration: e.target.value ? parseInt(e.target.value, 10) : '' })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateGoal} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
              Create Goal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Goal Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Goal</DialogTitle>
            <DialogDescription>Update the goal details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Goal Name</Label>
              <Input
                placeholder="e.g., Master JavaScript"
                value={goalForm.name}
                onChange={(e) => setGoalForm({ ...goalForm, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input
                placeholder="Brief description of the goal"
                value={goalForm.description}
                onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Domain</Label>
              <Input
                placeholder="e.g., Networking, Mathematics"
                value={goalForm.domain}
                onChange={(e) => setGoalForm({ ...goalForm, domain: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Duration (months)</Label>
              <Input
                type="number"
                min={1}
                step={1}
                placeholder="e.g., 2"
                value={goalForm.duration || ''}
                onChange={(e) => setGoalForm({ ...goalForm, duration: e.target.value ? parseInt(e.target.value, 10) : '' })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleUpdateGoal} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Alert Dialog */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the goal "<b>{selectedGoal?.name}</b>" and all associated tasks.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end gap-3">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button variant="destructive" onClick={handleDeleteGoal} disabled={isSubmitting}>
              {isSubmitting ? "Deleting..." : "Confirm Delete"}
            </Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
