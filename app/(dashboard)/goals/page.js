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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const DOMAINS = [
  'Frontend', 'Backend', 'Full Stack', 'DevOps', 'Cybersecurity', 'Networking',
  'Cloud Computing', 'Artificial Intelligence', 'Data Science', 'Mobile Development',
  'Game Development', 'Blockchain', 'Embedded Systems', 'UI/UX Design',
  'Database Engineering', 'Software Architecture', 'Testing & QA',
  'System Administration', 'Tech Stack'
]

const statusColors = {
  "In-Progress": "bg-amber-500/10 text-amber-600 border-amber-200 dark:bg-amber-500/20 dark:text-amber-400 dark:border-amber-500/30",
  "Completed": "bg-emerald-500/10 text-emerald-600 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30",
}

export default function GoalsPage() {
  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(true)
  const [teacherId, setTeacherId] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 15 })

  // Modal States
  const [activeModal, setActiveModal] = useState(null)
  const [selectedGoal, setSelectedGoal] = useState(null)

  // Form State
  const [goalForm, setGoalForm] = useState({ name: "", description: "", domain: "", duration: "", status: "In-Progress" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState({ text: "", type: "info" })

  const notify = (text, type = "info") => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: "", type: "info" }), 4000)
  }

  const fetchGoalsData = async (tid, page) => {
    try {
      const data = await getGoalsByTeacher(tid, page)
      setGoals(data.goals || data.data || [])
      if (data.pagination) setPagination(data.pagination)
    } catch (err) {
      notify("Failed to sync goals", "error")
    }
  }

  useEffect(() => {
    const init = async () => {
      setLoading(true)
      try {
        const { teacher } = await getTeacher()
        setTeacherId(teacher.id)
        await fetchGoalsData(teacher.id, currentPage)
      } catch (err) {
        notify("Could not load teacher profile", "error")
      } finally {
        setLoading(false)
      }
    }
    init()
  }, [currentPage])

  const handleSave = async () => {
    if (!goalForm.name || !goalForm.domain || !goalForm.duration) {
      return notify("Please fill in all required fields", "error")
    }

    setIsSubmitting(true)
    try {
      const payload = { ...goalForm, duration: parseInt(goalForm.duration, 10) }
      if (activeModal === 'create') {
        await createGoal(payload)
      } else {
        await updateGoal(selectedGoal.id, payload)
      }
      notify(`Goal successfully ${activeModal === 'create' ? 'created' : 'updated'}`)
      setActiveModal(null)
      fetchGoalsData(teacherId, currentPage)
    } catch (err) {
      notify(err?.response?.data?.message || "Operation failed", "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    setIsSubmitting(true)
    try {
      await deleteGoal(selectedGoal.id)
      notify("Goal removed")
      setActiveModal(null)
      fetchGoalsData(teacherId, currentPage)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 p-6">
      {/* Toast Notification */}
      {message.text && (
        <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-2xl shadow-2xl border flex items-center gap-3 animate-in fade-in slide-in-from-top-4 backdrop-blur-md ${message.type === 'error' ? 'bg-red-600 text-white border-red-400' : 'bg-zinc-900 text-white border-zinc-700'}`}>
          <p className="text-sm font-medium">{message.text}</p>
          <button onClick={() => setMessage({ text: "", type: "" })}><X className="size-4 opacity-70 hover:opacity-100" /></button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Goals</h1>
          <p className="text-muted-foreground mt-1">Manage technical learning paths and student tasks</p>
        </div>
        <Button size="lg" onClick={() => { setGoalForm({ name: "", description: "", domain: "", duration: "", status: "In-Progress" }); setActiveModal('create'); }} className="shadow-lg shadow-primary/20 rounded-xl">
          <Plus className="mr-2 size-5" /> Create New Goal
        </Button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
          <Loader2 className="size-10 animate-spin text-primary opacity-50" />
          <p className="text-muted-foreground font-medium animate-pulse">Syncing your dashboard...</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal, idx) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="group flex flex-col bg-card border rounded-3xl p-6 hover:shadow-2xl hover:shadow-black/5 dark:hover:shadow-white/5 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <BadgeComponent variant="outline" className={`px-3 py-1 rounded-full ${statusColors[goal.status] || "bg-muted"}`}>
                  {goal.status}
                </BadgeComponent>
                <BadgeComponent variant="secondary" className="bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 border">
                  {goal.domain}
                </BadgeComponent>
              </div>

              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-1">{goal.name}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">{goal.description}</p>
              </div>

              <div className="mt-6 pt-6 border-t flex items-center justify-between text-zinc-500">
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="flex items-center gap-1.5"><Calendar className="size-4" /> {goal.duration}m</span>
                  <span className="flex items-center gap-1.5"><Target className="size-4" /> {goal.tasks?.length || 0} Tasks</span>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-primary/10 hover:text-primary" onClick={() => { setSelectedGoal(goal); setActiveModal('view'); }}><Eye className="size-4" /></Button>
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-blue-500/10 hover:text-blue-500" onClick={() => { setSelectedGoal(goal); setGoalForm(goal); setActiveModal('edit'); }}><Edit2 className="size-4" /></Button>
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-red-500/10 hover:text-red-500" onClick={() => { setSelectedGoal(goal); setActiveModal('delete'); }}><Trash2 className="size-4" /></Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* VIEW MODAL (WITH TASK LIST) */}
      <Dialog open={activeModal === 'view'} onOpenChange={() => setActiveModal(null)}>
        <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden rounded-3xl border-none">
          <DialogHeader className="bg-zinc-950 p-8 text-white">
            <div className="flex justify-between items-start">
              <BadgeComponent className="bg-primary hover:bg-primary text-white border-none">{selectedGoal?.domain}</BadgeComponent>
              <span className="text-zinc-400 text-sm flex items-center gap-1"><Calendar className="size-4" /> {selectedGoal?.duration} Month Plan</span>
            </div>
            <DialogTitle className="text-3xl font-bold mt-4 text-left">{selectedGoal?.name}</DialogTitle>
            <DialogDescription className="text-zinc-400 mt-2 text-sm leading-relaxed text-left">
              {selectedGoal?.description}
            </DialogDescription>
          </DialogHeader>

          <div className="p-8 bg-card max-h-[400px] overflow-y-auto">
            <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Milestone Tasks</h4>
            <div className="space-y-4">
              {selectedGoal?.tasks?.length > 0 ? selectedGoal.tasks.map((task) => (
                <div key={task.id} className="flex items-start gap-4 p-4 rounded-2xl border bg-zinc-50 dark:bg-zinc-900/50">
                  <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold text-xs">{task.xpPoints}</div>
                  <div>
                    <p className="font-bold text-sm">{task.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                    <p className="text-[10px] font-medium text-primary mt-2 uppercase tracking-tight">Deadline: {new Date(task.deadline).toLocaleDateString()}</p>
                  </div>
                </div>
              )) : (
                <div className="text-center py-10 opacity-50 italic text-sm">No tasks assigned to this roadmap yet.</div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* CREATE / EDIT FORM */}
      <Dialog open={activeModal === 'create' || activeModal === 'edit'} onOpenChange={() => setActiveModal(null)}>
        <DialogContent className="rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">{activeModal === 'create' ? 'Launch New Goal' : 'Refine Goal'}</DialogTitle>
            <DialogDescription>Define the scope and technical domain for this learning goal.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-5 py-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase">Goal Name</Label>
              <Input placeholder="e.g. Advanced System Design" className="rounded-xl" value={goalForm.name} onChange={(e) => setGoalForm({ ...goalForm, name: e.target.value })} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Changed to an Input with a Datalist so it suggests domains but allows custom typing */}
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Technical Domain</Label>
                <Input
                  list="domains-list"
                  placeholder="Select or type domain"
                  className="rounded-xl"
                  value={goalForm.domain}
                  onChange={(e) => setGoalForm({ ...goalForm, domain: e.target.value })}
                />
                <datalist id="domains-list">
                  {DOMAINS.map((d) => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase">Status</Label>
                <Select value={goalForm.status} onValueChange={(val) => setGoalForm({ ...goalForm, status: val })}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="In-Progress" className="rounded-lg text-amber-500 font-medium">In-Progress</SelectItem>
                    <SelectItem value="Completed" className="rounded-lg text-emerald-500 font-medium">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase">Duration (Months)</Label>
              <Input type="number" min="1" className="rounded-xl" value={goalForm.duration} onChange={(e) => setGoalForm({ ...goalForm, duration: e.target.value })} />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase">Overview</Label>
              <Input placeholder="Describe the outcome..." className="rounded-xl" value={goalForm.description} onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSave} disabled={isSubmitting} className="w-full rounded-xl h-12 text-lg">
              {isSubmitting ? <Loader2 className="animate-spin" /> : activeModal === 'create' ? 'Create Roadmap' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* DELETE CONFIRMATION */}
      <AlertDialog open={activeModal === 'delete'} onOpenChange={() => setActiveModal(null)}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>Deleting <b>{selectedGoal?.name}</b> is permanent. All linked student tasks will be removed.</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end gap-3">
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <Button variant="destructive" className="rounded-xl" onClick={handleDelete} disabled={isSubmitting}>Confirm Delete</Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}