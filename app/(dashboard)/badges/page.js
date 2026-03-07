"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Award, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

import { useBadges } from "./hooks/useBadges"
import { BadgeCard } from "./components/BadgeCard"
import { BadgeFormDialog } from "./components/BadgeFormDialog"
import { DeleteBadgeDialog } from "./components/DeleteBadgeDialog"

export default function BadgesPage() {
  const {
    badges,
    loading,
    error,
    setError,
    currentPage,
    setCurrentPage,
    pagination,
    goals,
    handleCreate,
    handleUpdate,
    handleDelete
  } = useBadges()

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingBadge, setEditingBadge] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [badgeToDelete, setBadgeToDelete] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const openCreateDialog = () => {
    setEditingBadge(null)
    setIsFormOpen(true)
  }

  const openEditDialog = (badge) => {
    setEditingBadge(badge)
    setIsFormOpen(true)
  }

  const openDeleteDialog = (badge) => {
    setBadgeToDelete(badge)
    setIsDeleteDialogOpen(true)
  }

  const onFormSubmit = async (formData) => {
    setIsSubmitting(true)
    let res
    if (editingBadge) {
      res = await handleUpdate(editingBadge.id, formData)
    } else {
      res = await handleCreate(formData)
    }
    setIsSubmitting(false)
    return res
  }

  const onDeleteConfirm = async () => {
    if (!badgeToDelete) return { success: false }
    setIsDeleting(true)
    const res = await handleDelete(badgeToDelete.id)
    setIsDeleting(false)
    if (res.success) setBadgeToDelete(null)
    return res
  }

  return (
    <div className="space-y-6 relative z-10 p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Error Banner */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-3 bg-destructive/10 border border-destructive/20 rounded-md text-destructive text-sm flex items-center justify-between"
          >
            <span>{error}</span>
            <button onClick={() => setError("")} className="hover:text-destructive/80">
              <X className="size-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Badges</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage achievement badges and linked goals.
          </p>
        </div>

        <Button
          onClick={openCreateDialog}
          className="gap-2 shadow-lg hover:shadow-primary/20 transition-all"
        >
          <Plus className="size-4" />
          Create Badge
        </Button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="size-8 animate-spin text-primary" />
        </div>
      ) : badges.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-border rounded-xl bg-card/50">
          <div className="bg-muted p-4 rounded-full mb-4">
            <Award className="size-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg">No badges yet</h3>
          <p className="text-muted-foreground text-sm max-w-xs text-center mt-1">
            Create your first badge to start gamifying your platform.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>
            {badges.map((badge, index) => (
              <BadgeCard
                key={badge.id}
                badge={badge}
                index={index}
                goals={goals}
                onEdit={openEditDialog}
                onDelete={openDeleteDialog}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Pagination */}
      {pagination.total > 0 && (
        <div className="flex items-center justify-between pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {pagination.pages} • {pagination.total} total badges
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1 || loading}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(pagination.pages, prev + 1))}
              disabled={currentPage === pagination.pages || loading}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Dialogs */}
      <BadgeFormDialog
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        badge={editingBadge}
        goals={goals}
        onSubmit={onFormSubmit}
        isSubmitting={isSubmitting}
      />

      <DeleteBadgeDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={onDeleteConfirm}
        isDeleting={isDeleting}
      />
    </div>
  )
}