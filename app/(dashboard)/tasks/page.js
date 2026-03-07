"use client"

import { motion } from "framer-motion"
import { Loader2, Plus, Inbox } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
// Hooks
import { useTasks } from "./hooks/useTasks"
// Components
import { TaskCard } from "./components/TaskCard"
import { TaskFormDialog } from "./components/TaskFormDialog"
import { AssignTaskDialog } from "./components/AssignTaskDialog"
import { DeleteTaskDialog } from "./components/DeleteTaskDialog"
import { TaskFilters } from "./components/TaskFilters"
//
export default function TasksPage() {
  const {
    loading, tasks, goals, page, setPage, totalPages, fetchTasks,
    dialogOpen, setDialogOpen, formData, setFormData, selectedTask, setSelectedTask,
    assignUsers, selectedUserIds, setSelectedUserIds, toggleUserSelection, toggleAllUsers,
    assignSearch, setAssignSearch, assignGrade, setAssignGrade, assignDomain, setAssignDomain,
    loadingUsers, isSubmitting, handleCreate, handleUpdate, handleDelete, handleAssignSubmit,
    openEditModal, INITIAL_TASK_STATE
  } = useTasks()
  //
  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      {/* --- Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2   border-b border-muted">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
            Task Management
          </h1>
          <p className="text-muted-foreground mt-2 mb-4 text-lg">
            Create tasks, manage keys, and assign to students dynamically.
          </p>
        </div>
        <Button
          onClick={() => {
            setFormData(INITIAL_TASK_STATE)
            setDialogOpen(prev => ({ ...prev, create: true }))
          }}
          className="gap-2 shadow-lg rounded-xl h-11 px-6 bg-primary hover:bg-primary/90 transition-all hover:scale-105"
        >
          <Plus className="size-5" />
          <span className="font-semibold">Create New Task</span>
        </Button>
      </div>

      {/* --- Task List --- */}
      <div className="space-y-4">
        {loading ? (
          <div className="flex justify-center flex-col items-center h-64 gap-4">
            <Loader2 className="size-10 animate-spin text-primary" />
            <p className="text-muted-foreground animate-pulse">Loading Tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-24 border border-dashed rounded-2xl bg-muted/20 gap-4"
          >
            <div className="p-4 bg-primary/10 rounded-full">
              <Inbox className="size-12 text-primary/60" />
            </div>
            <h3 className="text-xl font-semibold">No tasks found</h3>
            <p className="text-muted-foreground text-center max-w-sm">
              You haven't created any tasks yet. Get started by clicking the "Create New Task" button above.
            </p>
            <Button
              variant="outline"
              className="mt-4 rounded-xl shadow-sm"
              onClick={() => {
                setFormData(INITIAL_TASK_STATE)
                setDialogOpen(prev => ({ ...prev, create: true }))
              }}
            >
              Create your first task
            </Button>
          </motion.div>
        ) : (
          <div className="grid gap-5">
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id || index}
                task={task}
                index={index}
                onAssign={(t) => {
                  setSelectedTask(t)
                  setDialogOpen(prev => ({ ...prev, assign: true }))
                }}
                onEdit={openEditModal}
                onDelete={(t) => {
                  setSelectedTask(t)
                  setDialogOpen(prev => ({ ...prev, delete: true }))
                }}
              />
            ))}
          </div>
        )}

        {/* --- Pagination --- */}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-10 pt-4">
            <Button
              variant="outline"
              className="rounded-xl shadow-sm"
              size="icon"
              disabled={page === 1}
              onClick={() => { setPage(p => p - 1); fetchTasks(page - 1); }}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <span className="text-sm font-medium px-4 py-2 bg-muted/30 rounded-lg border">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              className="rounded-xl shadow-sm"
              size="icon"
              disabled={page === totalPages}
              onClick={() => { setPage(p => p + 1); fetchTasks(page + 1); }}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}
      </div>

      {/* --- Dialogs --- */}
      <TaskFormDialog
        open={dialogOpen.create || dialogOpen.edit}
        onOpenChange={(val) => setDialogOpen(prev => ({ ...prev, create: val, edit: val }))}
        isCreate={dialogOpen.create}
        formData={formData}
        setFormData={setFormData}
        goals={goals}
        onSubmit={dialogOpen.create ? handleCreate : handleUpdate}
        isSubmitting={isSubmitting}
      />

      <AssignTaskDialog
        open={dialogOpen.assign}
        onOpenChange={(val) => {
          setDialogOpen(prev => ({ ...prev, assign: val }))
          if (!val) {
            setAssignSearch("")
            setSelectedUserIds([])
            setAssignGrade("all")
            setAssignDomain("all")
          }
        }}
        selectedTask={selectedTask}
        assignSearch={assignSearch}
        setAssignSearch={setAssignSearch}
        assignGrade={assignGrade}
        setAssignGrade={setAssignGrade}
        assignDomain={assignDomain}
        setAssignDomain={setAssignDomain}
        goals={goals}
        assignUsers={assignUsers}
        selectedUserIds={selectedUserIds}
        toggleUserSelection={toggleUserSelection}
        toggleAllUsers={toggleAllUsers}
        handleAssignSubmit={handleAssignSubmit}
        isSubmitting={isSubmitting}
        loadingUsers={loadingUsers}
      />

      <DeleteTaskDialog
        open={dialogOpen.delete}
        onOpenChange={(val) => setDialogOpen(prev => ({ ...prev, delete: val }))}
        task={selectedTask}
        onDelete={handleDelete}
      />
    </div>
  )
}