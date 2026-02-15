"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Users, Calendar, CheckCircle2, Clock, XCircle, Plus, Edit2, Trash2,
  Search, Loader2, ChevronLeft, ChevronRight, Key
} from "lucide-react"
import {
  getAllTasks, createTask, updateTask, deleteTask, assignTask
} from "@/services/taskService"
import {
  getTeacher
} from "@/services/teacherService"
import {
  getAllUsers, searchUsers, getUsersByGoal
} from "@/services/userService"
import {
  getAllGoals
} from "@/services/goalService"
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select"
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle
} from "@/components/ui/alert-dialog"
import { format } from "date-fns"

const INITIAL_TASK_STATE = {
  title: "",
  description: "",
  deadline: "",
  taskKey: "",
  isUsedKey: false,
  goalId: "no-goal"
}

export default function TasksPage() {
  // --- Global State ---
  const [currentTeacher, setCurrentTeacher] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // --- Data State ---
  const [tasks, setTasks] = useState([])
  const [goals, setGoals] = useState([])

  // --- Pagination State ---
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  // --- Dialog State ---
  const [dialogOpen, setDialogOpen] = useState({
    create: false,
    edit: false,
    assign: false,
    delete: false
  })

  // --- Form & Selection State ---
  const [formData, setFormData] = useState(INITIAL_TASK_STATE)
  const [selectedTask, setSelectedTask] = useState(null)

  // --- Assignment Specific State ---
  const [assignUsers, setAssignUsers] = useState([])
  const [selectedUserIds, setSelectedUserIds] = useState([])
  const [assignSearch, setAssignSearch] = useState("")
  const [assignGoalFilter, setAssignGoalFilter] = useState("all")
  const [loadingUsers, setLoadingUsers] = useState(false)


  const fetchInitialData = useCallback(async () => {
    setLoading(true)
    try {
      // 
      const teacherRes = await getTeacher()
      const teacher = teacherRes.teacher
      setCurrentTeacher(teacher)
      //
      await fetchTasks(1)
      // 
      const goalsRes = await getAllGoals(1, 50)
      setGoals(goalsRes.goals || goalsRes.data?.goals || [])
    } catch (err) {
      console.error("Error loading initial data:", err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchInitialData()
  }, [fetchInitialData])

  // ------------------------------------------------------------------
  // 2. Task Operations
  // ------------------------------------------------------------------
  const fetchTasks = async (currentPage) => {
    try {
      const res = await getAllTasks(currentPage, 15)
      setTasks(res.tasks || res.data?.tasks || [])

      // Handle pagination data
      const meta = res.pagination || res.meta
      if (meta) {
        setTotalPages(meta.pages || Math.ceil(meta.total / meta.limit) || 1)
      }
    } catch (err) {
      console.error("Failed to fetch tasks", err)
    }
  }

  const handleCreate = async () => {
    if (!formData.title || !formData.description) return

    setIsSubmitting(true)
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        isUsedKey: formData.isUsedKey,
        // Only send taskKey if isUsedKey is true
        taskKey: formData.isUsedKey ? formData.taskKey : null,
        // Handle "no-goal" value
        goalId: formData.goalId === "no-goal" ? null : formData.goalId,
        deadline: formData.deadline || null
      }

      await createTask(payload)
      setDialogOpen(prev => ({ ...prev, create: false }))
      setFormData(INITIAL_TASK_STATE)
      fetchTasks(1)
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdate = async () => {
    if (!selectedTask) return
    setIsSubmitting(true)
    try {
      // Build sanitized payload: only include keys expected by API and avoid sending nulls
      const payload = { title: formData.title }
      if (formData.description && formData.description.trim() !== "") payload.description = formData.description
      payload.isUsedKey = !!formData.isUsedKey
      if (formData.isUsedKey && formData.taskKey && formData.taskKey.trim() !== "") payload.taskKey = formData.taskKey
      if (formData.goalId && formData.goalId !== "no-goal") payload.goalId = formData.goalId
      if (formData.deadline && formData.deadline.trim() !== "") payload.deadline = formData.deadline

      // Debug: log outgoing payload
      console.debug("Updating task", selectedTask?.id || selectedTask, payload)

      await updateTask(selectedTask, payload)
      setDialogOpen(prev => ({ ...prev, edit: false }))
      fetchTasks(page)
    } catch (err) {
      // Detailed axios error output for debugging
      console.error({
        message: err.message,
        status: err.response?.status,
        headers: err.response?.headers,
        data: err.response?.data,
        toJSON: err.toJSON ? err.toJSON() : undefined,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedTask) return
    try {
      await deleteTask(selectedTask)
      setTasks(prev => prev.filter(t => t.id !== selectedTask.id))
      setDialogOpen(prev => ({ ...prev, delete: false }))
    } catch (err) {
      console.error(err.response?.data || err.message || err)
    }
  }

  // ------------------------------------------------------------------
  // 3. Assignment Logic
  // ------------------------------------------------------------------

  // Triggered when Assign Dialog opens or filters change
  const fetchUsersForAssignment = useCallback(async () => {
    setLoadingUsers(true)
    try {
      let res

      // Priority 1: Filter by Goal
      if (assignGoalFilter && assignGoalFilter !== "all") {
        res = await getUsersByGoal(assignGoalFilter, 1)
      }
      // Priority 2: Search by Name
      else if (assignSearch.trim().length > 0) {
        res = await searchUsers(assignSearch, 1)
      }
      // Priority 3: Fetch All
      else {
        res = await getAllUsers(1)
      }

      setAssignUsers(res.users || res.data?.users || [])
    } catch (err) {
      console.error("Error fetching users:", err)
    } finally {
      setLoadingUsers(false)
    }
  }, [assignSearch, assignGoalFilter])

  // Effect to refetch users when filters change inside the dialog
  useEffect(() => {
    if (dialogOpen.assign) {
      const timeoutId = setTimeout(() => {
        fetchUsersForAssignment()
      }, 300) // Debounce search
      return () => clearTimeout(timeoutId)
    }
  }, [dialogOpen.assign, assignSearch, assignGoalFilter, fetchUsersForAssignment])

  const handleAssignSubmit = async () => {
    if (!selectedTask || selectedUserIds.length === 0) return
    setIsSubmitting(true)
    try {
      // Send bulk assign request with array of ids
      await assignTask(selectedTask, selectedUserIds)

      setDialogOpen(prev => ({ ...prev, assign: false }))
      setSelectedUserIds([])
      setAssignSearch("")
      setAssignGoalFilter("all")

      // Refresh tasks to update assignment counts/status if needed
      fetchTasks(page)
    } catch (err) {
      console.error("Assignment failed", err.response?.data || err.message || err)
    } finally {
      setIsSubmitting(false)
    }
  }

  // ------------------------------------------------------------------
  // 4. Helper Functions
  // ------------------------------------------------------------------

  const openEditModal = (task) => {
    setSelectedTask(task)
    setFormData({
      title: task.title || "",
      description: task.description || "",
      deadline: task.deadline ? task.deadline.split('T')[0] : "",
      taskKey: task.taskKey || "",
      isUsedKey: !!task.isUsedKey, // Ensure boolean
      goalId: task.goalId || "no-goal"
    })
    setDialogOpen(prev => ({ ...prev, edit: true }))
  }

  const toggleUserSelection = (userId) => {
    setSelectedUserIds(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  // ------------------------------------------------------------------
  // Render
  // ------------------------------------------------------------------

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">

      {/* --- Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Task Management</h1>
          <p className="text-muted-foreground">
            Create tasks, manage keys, and assign to students.
          </p>
        </div>
        <Button
          onClick={() => {
            setFormData(INITIAL_TASK_STATE)
            setDialogOpen(prev => ({ ...prev, create: true }))
          }}
          className="gap-2 shadow-lg"
        >
          <Plus className="size-4" /> Create New Task
        </Button>
      </div>

      {/* --- Task List --- */}
      <div className="space-y-4">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-20 border rounded-xl bg-muted/20">
            <p className="text-muted-foreground">No tasks found. Create one to get started.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {tasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group relative flex flex-col sm:flex-row gap-4 p-5 rounded-xl border bg-card shadow-sm hover:shadow-md transition-all"
              >
                {/* Status Indicator Stripe */}
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl ${task.isUsedKey ? "bg-amber-500" : "bg-blue-500"}`} />

                <div className="flex-1 space-y-2 pl-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{task.title}</h3>
                    {task.isUsedKey && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">
                        <Key className="size-3 mr-1" /> Key Protected
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {task.description}
                  </p>

                  <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
                    {task.deadline && (
                      <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-md">
                        <Calendar className="size-3.5" />
                        <span>Due: {format(new Date(task.deadline), "MMM d, yyyy")}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-md">
                      <Users className="size-3.5" />
                      {/* Assuming backend returns assignments array or count */}
                      <span>{task.assignments?.length || 0} Assigned</span>
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-center gap-2 border-t sm:border-t-0 sm:border-l pt-4 sm:pt-0 sm:pl-4 mt-2 sm:mt-0">
                  <Button
                    size="sm"
                    variant="default"
                    className="w-full sm:w-auto gap-2"
                    onClick={() => {
                      setSelectedTask(task)
                      setDialogOpen(prev => ({ ...prev, assign: true }))
                    }}
                  >
                    <Users className="size-4" /> Assign
                  </Button>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => openEditModal(task)}
                    >
                      <Edit2 className="size-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-destructive hover:bg-destructive/10 border-destructive/20"
                      onClick={() => {
                        setSelectedTask(task)
                        setDialogOpen(prev => ({ ...prev, delete: true }))
                      }}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* --- Pagination --- */}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <Button
              variant="outline"
              size="icon"
              disabled={page === 1}
              onClick={() => { setPage(p => p - 1); fetchTasks(page - 1); }}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="icon"
              disabled={page === totalPages}
              onClick={() => { setPage(p => p + 1); fetchTasks(page + 1); }}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Dialogs */}
      {/* ------------------------------------------------------------------ */}

      {/* CREATE & EDIT DIALOG */}
      <Dialog
        open={dialogOpen.create || dialogOpen.edit}
        onOpenChange={(val) => setDialogOpen(prev => ({ ...prev, create: val, edit: val }))}
      >
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{dialogOpen.create ? "Create New Task" : "Edit Task"}</DialogTitle>
            <DialogDescription>Fill in the details below. Tasks with keys require students to enter the correct code.</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Task Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Algebra Homework 1"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="desc">Description</Label>
              <Textarea
                id="desc"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Instructions for the students..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="goal">Linked Goal</Label>
                <Select
                  value={formData.goalId}
                  onValueChange={(val) => setFormData({ ...formData, goalId: val })}
                >
                  <SelectTrigger id="goal">
                    <SelectValue placeholder="Select a goal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="no-goal">No Goal Linked</SelectItem>
                    {goals.map(g => (
                      <SelectItem key={g.id} value={g.id}>
                        {g.title || g.name || g.domain || "Goal " + g.id}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="date">Deadline (Optional)</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.deadline}
                  onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                />
              </div>
            </div>

            <div className="bg-muted/30 p-4 rounded-lg border space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="usedKey"
                  checked={formData.isUsedKey}
                  onCheckedChange={(checked) => setFormData({ ...formData, isUsedKey: checked })}
                />
                <Label htmlFor="usedKey" className="font-medium cursor-pointer">
                  Require Secret Key?
                </Label>
              </div>

              <AnimatePresence>
                {formData.isUsedKey && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-2">
                      <Label htmlFor="key" className="text-xs text-muted-foreground mb-1.5 block">
                        Secret Key (Students must enter this to start)
                      </Label>
                      <Input
                        id="key"
                        value={formData.taskKey}
                        onChange={e => setFormData({ ...formData, taskKey: e.target.value })}
                        placeholder="e.g. MATH-2024"
                        className="bg-background"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(prev => ({ ...prev, create: false, edit: false }))}>
              Cancel
            </Button>
            <Button onClick={dialogOpen.create ? handleCreate : handleUpdate} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
              {dialogOpen.create ? "Create Task" : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ASSIGNMENT DIALOG */}
      <Dialog
        open={dialogOpen.assign}
        onOpenChange={(val) => {
          setDialogOpen(prev => ({ ...prev, assign: val }))
          if (!val) {
            setAssignSearch("")
            setSelectedUserIds([])
            setAssignGoalFilter("all")
          }
        }}
      >
        <DialogContent className="sm:max-w-2xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Assign Task</DialogTitle>
            <DialogDescription>
              Assign <strong>{selectedTask?.title}</strong> to students.
            </DialogDescription>
          </DialogHeader>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
              <Input
                placeholder="Search students by name..."
                className="pl-9"
                value={assignSearch}
                onChange={e => setAssignSearch(e.target.value)}
              />
            </div>

            <Select
              value={assignGoalFilter}
              onValueChange={setAssignGoalFilter}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by Goal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Goals</SelectItem>
                {goals.map(g => (
                  <SelectItem key={g.id} value={g.id}>
                    {g.title || g.domain}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* User List */}
          <div className="flex-1 overflow-y-auto border rounded-md p-2 space-y-1 bg-muted/10 min-h-0">
            {loadingUsers ? (
              <div className="flex justify-center py-8"><Loader2 className="animate-spin text-muted-foreground" /></div>
            ) : assignUsers.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No students found.</div>
            ) : (
              assignUsers.map(user => (
                <div
                  key={user.id}
                  className={`flex items-center space-x-3 p-3 rounded-md transition-colors cursor-pointer border ${selectedUserIds.includes(user.id) ? "bg-primary/10 border-primary/20" : "hover:bg-accent border-transparent"
                    }`}
                  onClick={() => toggleUserSelection(user.id)}
                >
                  <Checkbox
                    checked={selectedUserIds.includes(user.id)}
                    onCheckedChange={() => toggleUserSelection(user.id)}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium leading-none">{user.fullName || user.username}</p>
                    <p className="text-xs text-muted-foreground mt-1">{user.email}</p>
                  </div>
                  {/* Optional: Show role or goal info if available */}
                </div>
              ))
            )}
          </div>

          <DialogFooter className="flex items-center justify-between sm:justify-between border-t pt-4">
            <span className="text-sm text-muted-foreground">
              {selectedUserIds.length} student(s) selected
            </span>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setDialogOpen(prev => ({ ...prev, assign: false }))}>
                Cancel
              </Button>
              <Button onClick={handleAssignSubmit} disabled={isSubmitting || selectedUserIds.length === 0}>
                {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
                Assign Task
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* DELETE CONFIRMATION */}
      <AlertDialog
        open={dialogOpen.delete}
        onOpenChange={(val) => setDialogOpen(prev => ({ ...prev, delete: val }))}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the task
              <strong> "{selectedTask?.title}" </strong> and remove it from all assigned students.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
              Delete Task
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  )
}