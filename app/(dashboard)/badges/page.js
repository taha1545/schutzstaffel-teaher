"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Award, Trash2, Edit2, X, Upload, ImageIcon, Loader2 } from "lucide-react"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { getAllBadges, createBadge, updateBadge, deleteBadge } from "@/services/badgeService"

export default function BadgesPage() {
  // --- Global State ---
  const [badges, setBadges] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // --- Pagination State ---
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({
    total: 0,
    limit: 8,
    pages: 1,
  })

  // --- Create State ---
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [createForm, setCreateForm] = useState({
    name: "",
    minXpRequired: "",
    description: "",
  })
  const [createImageFile, setCreateImageFile] = useState(null)
  const [createImagePreview, setCreateImagePreview] = useState(null)

  // --- Edit State ---
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [editingBadge, setEditingBadge] = useState(null)
  const [editImageFile, setEditImageFile] = useState(null)
  const [editImagePreview, setEditImagePreview] = useState(null)

  // --- Delete State ---
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [badgeToDelete, setBadgeToDelete] = useState(null)

  // Load badges when page changes
  useEffect(() => {
    fetchBadges(currentPage)
  }, [currentPage])

  const fetchBadges = async (page) => {
    try {
      setLoading(true)
      const data = await getAllBadges(page)
      setBadges(data.badges || [])
      if (data.pagination) {
        setPagination(data.pagination)
      }
    } catch (err) {
      setError("Failed to load badges")
    } finally {
      setLoading(false)
    }
  }

  const handleImageSelect = (e, setFile, setPreview) => {
    const file = e.target.files?.[0]
    if (file) {
      setFile(file)
      const objectUrl = URL.createObjectURL(file)
      setPreview(objectUrl)
    }
  }

  // Clean up object URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      if (createImagePreview) URL.revokeObjectURL(createImagePreview)
      if (editImagePreview) URL.revokeObjectURL(editImagePreview)
    }
  }, [createImagePreview, editImagePreview])

  const handleCreateSubmit = async () => {
    if (!createForm.name || !createForm.minXpRequired || !createForm.description) {
      setError("Please fill all required fields")
      return
    }
    setIsCreating(true)
    try {
      const formData = new FormData()
      formData.append("name", createForm.name)
      formData.append("minXpRequired", createForm.minXpRequired)
      formData.append("description", createForm.description)
      if (createImageFile) {
        formData.append("image", createImageFile)
      }
      const createdBadge = await createBadge(formData)
      fetchBadges(currentPage)
      setCreateForm({ name: "", minXpRequired: "", description: "" })
      setCreateImageFile(null)
      setCreateImagePreview(null)
      setIsAddDialogOpen(false)
      setError("")
    } catch (err) {
      setError("Failed to create badge. Check server logs.")
    } finally {
      setIsCreating(false)
    }
  }

  const openEditDialog = (badge) => {
    setEditingBadge({ ...badge })
    setEditImagePreview(badge.iconPath || "")
    setEditImageFile(null)
    setIsEditDialogOpen(true)
  }

  const handleUpdateSubmit = async () => {
    if (!editingBadge.name || !editingBadge.minXpRequired || !editingBadge.description) {
      setError("Please fill all required fields")
      return
    }
    setIsUpdating(true)
    try {
      const updatedBadge = await updateBadge(editingBadge.id, editingBadge)
      setBadges(badges.map((b) => (b.id === editingBadge.id ? updatedBadge : b)))
      setIsEditDialogOpen(false)
      setEditingBadge(null)
      setError("")
    } catch (err) {
      setError("Failed to update badge")
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDeleteSubmit = async () => {
    if (!badgeToDelete) return
    setIsDeleting(true)
    try {
      await deleteBadge(badgeToDelete.id)
      setBadges((prev) => prev.filter((b) => b.id !== badgeToDelete.id))
      setIsDeleteDialogOpen(false)
      setBadgeToDelete(null)
      setError("")
    } catch (err) {
      setError("Failed to delete badge")
    } finally {
      setIsDeleting(false)
    }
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
            Manage achievement badges and XP requirements.
          </p>
        </div>

        <Button
          onClick={() => setIsAddDialogOpen(true)}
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
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Card Content */}
                <div className="p-6 flex flex-col items-center text-center space-y-4">
                  <div className="relative size-20 rounded-full bg-gradient-to-b from-primary/10 to-primary/5 p-4 flex items-center justify-center shadow-inner">
                    {badge.iconPath ? (
                      <img
                        src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${badge.iconPath}`}
                        className="size-full object-contain drop-shadow-sm"
                      />
                    ) : (
                      <Award className="size-10 text-primary" />
                    )}
                  </div>

                  <div className="space-y-1 w-full">
                    <h3 className="font-bold text-lg text-foreground truncate">{badge.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 min-h-[2.5em]">
                      {badge.description}
                    </p>
                  </div>

                  <div className="w-full pt-4 border-t border-border mt-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">XP Required</span>
                      <span className="font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                        {badge.minXpRequired}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Overlay Actions - Better UX than nested dialogs */}
                <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="shadow-sm"
                    onClick={() => openEditDialog(badge)}
                  >
                    <Edit2 className="size-3 mr-1" /> Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="shadow-sm"
                    onClick={() => {
                      setBadgeToDelete(badge)
                      setIsDeleteDialogOpen(true)
                    }}
                  >
                    <Trash2 className="size-3 mr-1" /> Delete
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Pagination */}
      {(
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

      {/* --- CREATE DIALOG --- */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Badge</DialogTitle>
            <DialogDescription>
              Add a new achievement for your students.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="flex justify-center">
              <label className="cursor-pointer group relative flex flex-col items-center justify-center w-32 h-32 rounded-full border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50 transition-colors bg-muted/20 overflow-hidden">
                {createImagePreview ? (
                  <img src={createImagePreview} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                  <div className="flex flex-col items-center text-muted-foreground group-hover:text-primary">
                    <Upload className="size-6 mb-1" />
                    <span className="text-[10px]">Upload Icon</span>
                  </div>
                )}
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => handleImageSelect(e, setCreateImageFile, setCreateImagePreview)}
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2">
                <Label>Badge Name</Label>
                <Input
                  placeholder="e.g. Speed Runner"
                  value={createForm.name}
                  onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                />
              </div>
              <div className="space-y-2 col-span-2 sm:col-span-1">
                <Label>Min XP</Label>
                <Input
                  type="text"
                  placeholder="100"
                  value={createForm.minXpRequired}
                  onChange={(e) => setCreateForm({ ...createForm, minXpRequired: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="What is this badge for?"
                value={createForm.description}
                onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateSubmit} disabled={isCreating}>
              {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* --- EDIT DIALOG --- */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Badge</DialogTitle>
          </DialogHeader>
          {editingBadge && (
            <div className="space-y-4 py-2">
              <div className="flex justify-center">
                <label className="cursor-pointer group relative flex flex-col items-center justify-center w-32 h-32 rounded-full border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50 transition-colors bg-muted/20 overflow-hidden">
                  {editImagePreview ? (
                    <img src={editImagePreview} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <div className="flex flex-col items-center text-muted-foreground">
                      <ImageIcon className="size-6 mb-1" />
                      <span className="text-[10px]">Change Icon</span>
                    </div>
                  )}
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleImageSelect(e, setEditImageFile, setEditImagePreview)}
                  />
                </label>
              </div>

              <div className="space-y-2">
                <Label>Badge Name</Label>
                <Input
                  value={editingBadge.name}
                  onChange={(e) => setEditingBadge({ ...editingBadge, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Min XP Required</Label>
                <Input
                  type="text"
                  value={editingBadge.minXpRequired}
                  onChange={(e) => setEditingBadge({ ...editingBadge, minXpRequired: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={editingBadge.description}
                  onChange={(e) => setEditingBadge({ ...editingBadge, description: e.target.value })}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleUpdateSubmit} disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* --- DELETE ALERT --- */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Badge </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The badge will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={isDeleting}
              onClick={handleDeleteSubmit}
              className="gap-2"
            >
              {isDeleting && <Loader2 className="size-4 animate-spin" />}
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}