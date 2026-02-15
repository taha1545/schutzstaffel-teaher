"use client"

import { useState, useEffect, useCallback } from "react"
import { Search, Edit2, Trash2, UserPlus, Loader2, X, CheckCircle2, Clock, Trophy, Flame } from "lucide-react"
import {
  getAllUsers,
  searchUsers,
  getUserById,
  updateUser,
  deleteUser,
  createUser,
  getGrades,
  getStudentDetails,
} from "@/services/userService"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function UsersPage() {
  //
  const [grades, setGrades] = useState([]);
  //
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 15 })
  // Modals
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false)
  // Data States
  const [selectedUser, setSelectedUser] = useState(null)
  const [userDetails, setUserDetails] = useState(null)
  const [detailsLoading, setDetailsLoading] = useState(false)
  // Forms
  const [userForm, setUserForm] = useState({ fullName: "", email: "", grade: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState({ text: "", type: "info" })
  //
  const notify = (text, type = "info") => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: "", type: "info" }), 4000)
  }
  // --- LOGIC: FETCHING GRADES 
  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const response = await getGrades()
        setGrades(response.grades || response.data?.grades || [])
      } catch (err) {
        notify("Failed to load grades", "error")
      }
    }
    fetchGrades()
  }, [])
  // --- LOGIC: FETCHING USERS ---
  useEffect(() => {
    const handler = setTimeout(async () => {
      try {
        setLoading(true)
        let data
        const query = searchQuery.trim()
        // 
        if (query.length >= 2) {
          try {
            data = await searchUsers(query, currentPage)
          } catch (err) {
            console.error("Search error:", err)
            data = await getAllUsers(currentPage)
          }
        } else if (query.length > 0) {
          notify("Enter at least 2 characters to search", "info")
          data = { users: [], pagination: { total: 0, pages: 1, limit: 15 } }
        } else {
          data = await getAllUsers(currentPage)
        }
        setUsers(data.users || [])
        if (data.pagination) setPagination(data.pagination)
      } catch (err) {
        console.error("Data loading error:", err)
        notify("Failed to load data from server", "error")
        setUsers([])
      } finally {
        setLoading(false)
      }
    }, 300)
    return () => clearTimeout(handler)
  }, [searchQuery, currentPage])
  // 
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery])

  // --- LOGIC: ACTIONS ---

  const handleCreateUser = async () => {
    if (!userForm.fullName || !userForm.email) return notify("Missing fields", "error")
    setIsSubmitting(true)
    try {
      await createUser(userForm)
      notify("User created successfully!")
      setIsAddDialogOpen(false)
      setUserForm({ fullName: "", email: "", grade: "" })
      // 
      const data = await getAllUsers(1)
      setUsers(data.users || [])
      if (data.pagination) setPagination(data.pagination)
      setCurrentPage(1)
    } catch (err) {
      const errorMsg = err?.response?.data?.message || "Email might already exist"
      notify(errorMsg, "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSaveEdit = async () => {
    if (!userForm.fullName || !userForm.email) return notify("Missing fields", "error")
    setIsSubmitting(true)
    try {
      // 
      const changedFields = {}
      if (selectedUser.fullName !== userForm.fullName) changedFields.fullName = userForm.fullName
      if (selectedUser.email !== userForm.email) changedFields.email = userForm.email
      if (selectedUser.grade !== userForm.grade) changedFields.grade = userForm.grade
      //
      if (Object.keys(changedFields).length === 0) {
        notify("No changes made")
        setIsEditDialogOpen(false)
        return
      }
      await updateUser(selectedUser.id, changedFields)
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...changedFields } : u))
      setIsEditDialogOpen(false)
      setUserForm({ fullName: "", email: "", grade: "" })
      notify("User updated successfully")
    } catch (err) {
      const errorMsg = err?.response?.data?.message || "Update failed"
      notify(errorMsg, "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleConfirmDelete = async () => {
    setIsSubmitting(true)
    try {
      await deleteUser(selectedUser.id)
      setUsers(users.filter(u => u.id !== selectedUser.id))
      setIsDeleteAlertOpen(false)
      notify("User deleted permanently")
    } catch (err) {
      notify("Delete failed", "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const openDetails = async (user) => {
    setSelectedUser(user)
    setIsDetailsModalOpen(true)
    setDetailsLoading(true)
    try {
      const response = await getStudentDetails(user.id)
      if (response.data) {
        setUserDetails(response.data)
      } else if (response.user) {
        setUserDetails(response)
      } else {
        setUserDetails(response)
      }
    } catch (err) {
      console.error("Failed to fetch details:", err)
      notify("Failed to load student details", "error")
    } finally {
      setDetailsLoading(false)
    }
  }
  //
  const getInitials = (name = "?") => name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
  //
  return (
    <div className="max-w-7xl mx-auto space-y-6 p-4">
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
          <h1 className="text-3xl font-extrabold tracking-tight">Student Directory</h1>
          <p className="text-muted-foreground text-sm">Manage academic profiles and track learning progress.</p>
        </div>
        <Button onClick={() => { setUserForm({ fullName: "", email: "", grade: "" }); setIsAddDialogOpen(true); }} className="gap-2">
          <UserPlus className="size-4" /> Add New Student
        </Button>
      </div>

      {/* Search & Stats Bar */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search name, email (min 2 chars)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="size-4 text-muted-foreground hover:text-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Main Table */}
      <div className="rounded-lg border bg-card shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="w-16">User</TableHead>
                <TableHead className="min-w-[150px]">Full Name</TableHead>
                <TableHead className="hidden sm:table-cell min-w-[120px]">Grade</TableHead>
                <TableHead className="min-w-[100px]">Level</TableHead>
                <TableHead className="text-right min-w-[120px] px-2">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-40 text-center py-12">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Loader2 className="size-8 animate-spin text-primary" />
                      <p className="text-sm text-muted-foreground">Loading students...</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-40 text-center py-12">
                    <p className="text-sm text-muted-foreground">No students found. Try adjusting your search.</p>
                  </TableCell>
                </TableRow>
              ) : users.map((user) => (
                <TableRow key={user.id} className="hover:bg-muted/50 transition-colors">
                  <TableCell>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">{getInitials(user.fullName)}</AvatarFallback>
                    </Avatar>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-sm">{user.fullName}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline" className="text-xs">{user.grade || 'N/A'}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-primary">Lvl {user.level}</span>
                      <Progress value={(user.xpPoints % 100)} className="w-12 h-1.5" />
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-500/10 hover:text-blue-500" title="View Details" onClick={() => openDetails(user)}><Search className="size-4" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive" title="Delete" onClick={() => { setSelectedUser(user); setIsDeleteAlertOpen(true); }}><Trash2 className="size-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-between border-t bg-muted/30 px-4 py-3">
            <p className="text-sm text-muted-foreground">
              Page {currentPage} of {pagination.pages} · {pagination.total} total students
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
      </div>

      {/* MODALS: ADD/EDIT (Unified UI) */}
      <Dialog open={isAddDialogOpen || isEditDialogOpen} onOpenChange={(val) => { setIsAddDialogOpen(val); setIsEditDialogOpen(val); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isEditDialogOpen ? "Update Student" : "Register Student"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <Label>Full Name</Label>
              <Input value={userForm.fullName} onChange={e => setUserForm({ ...userForm, fullName: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label>Email Address</Label>
              <Input type="email" value={userForm.email} onChange={e => setUserForm({ ...userForm, email: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label>Grade / Class</Label>
              <Select value={userForm.grade || ""} onValueChange={(val) => setUserForm({ ...userForm, grade: val })}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select a grade" />
                </SelectTrigger>
                <SelectContent className="bg-background border border-input shadow-md">
                  {grades && grades.length > 0 ? (
                    grades.map((grade) => (
                      <SelectItem key={grade} value={grade} className="hover:bg-accent hover:text-accent-foreground cursor-pointer">
                        {grade}
                      </SelectItem>
                    ))
                  ) : (
                    <div className="p-2 text-sm text-muted-foreground">No grades available</div>
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => { setIsAddDialogOpen(false); setIsEditDialogOpen(false); setUserForm({ fullName: "", email: "", grade: "" }); }}>Cancel</Button>
            <Button onClick={isEditDialogOpen ? handleSaveEdit : handleCreateUser} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
              {isEditDialogOpen ? "Save Changes" : "Create Account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL: BETTER DETAILS */}
      <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden">
          <DialogTitle className="sr-only">Student Details - {userDetails?.user?.fullName}</DialogTitle>
          {detailsLoading ? (
            <div className="p-20 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>
          ) : userDetails && (
            <div className="flex flex-col">
              <div className="bg-primary p-6 text-primary-foreground">
                <div className="flex items-center gap-4">
                  <Avatar className="size-16 border-2 border-primary-foreground/20">
                    <AvatarFallback className="bg-white/20 text-xl">{getInitials(userDetails.user?.fullName)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-2xl font-bold">{userDetails.user?.fullName}</h2>
                    <p className="opacity-80">{userDetails.user?.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="bg-white/10 p-2 rounded-lg text-center">
                    <Flame className="size-4 mx-auto mb-1 text-orange-400" />
                    <div className="text-xs opacity-70">Streak</div>
                    <div className="font-bold">{userDetails.user?.currentStreak} Days</div>
                  </div>
                  <div className="bg-white/10 p-2 rounded-lg text-center">
                    <Trophy className="size-4 mx-auto mb-1 text-yellow-400" />
                    <div className="text-xs opacity-70">XP Points</div>
                    <div className="font-bold">{userDetails.user?.xpPoints}</div>
                  </div>
                  <div className="bg-white/10 p-2 rounded-lg text-center">
                    <CheckCircle2 className="size-4 mx-auto mb-1 text-green-400" />
                    <div className="text-xs opacity-70">Level</div>
                    <div className="font-bold">{userDetails.user?.level}</div>
                  </div>
                </div>
              </div>

              <Tabs defaultValue="overview" className="p-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="overview">Progress Overview</TabsTrigger>
                  <TabsTrigger value="tasks">Task History</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Completion Rate</span>
                      <span className="font-bold">{userDetails.summary?.percentage}%</span>
                    </div>
                    <Progress value={userDetails.summary?.percentage} className="h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="border rounded-lg p-3">
                      <p className="text-xs text-muted-foreground uppercase">Completed</p>
                      <p className="text-2xl font-bold text-green-600">{userDetails.summary?.completed}</p>
                    </div>
                    <div className="border rounded-lg p-3">
                      <p className="text-xs text-muted-foreground uppercase">Pending</p>
                      <p className="text-2xl font-bold text-yellow-600">{userDetails.summary?.pending}</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="tasks" className="pt-4 max-h-64 overflow-y-auto">
                  <div className="space-y-2">
                    {userDetails.pendingTasks?.map((t, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border rounded text-sm hover:bg-accent/50">
                        <div className="flex-1">
                          <span className="flex items-center gap-2"><Clock className="size-3 text-yellow-500" /> <span className="font-medium">{t.task?.title}</span></span>
                          <p className="text-xs text-muted-foreground mt-1">{t.task?.description}</p>
                        </div>
                        <Badge variant="secondary" className="flex-shrink-0 ml-2">Pending</Badge>
                      </div>
                    ))}
                    {userDetails.completedTasks?.map((t, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border rounded text-sm bg-green-50/50 hover:bg-green-100/50">
                        <div className="flex-1">
                          <span className="flex items-center gap-2"><CheckCircle2 className="size-3 text-green-500" /> <span className="font-medium">{t.task?.title}</span></span>
                          <p className="text-xs text-muted-foreground mt-1">{t.task?.description}</p>
                        </div>
                        <Badge className="bg-green-500 flex-shrink-0 ml-2">Done</Badge>
                      </div>
                    ))}
                    {!userDetails.pendingTasks?.length && !userDetails.completedTasks?.length && (
                      <p className="text-center text-sm text-muted-foreground py-8">No tasks assigned yet</p>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
              <div className="p-4 border-t bg-muted/30 flex justify-end">
                <Button variant="outline" onClick={() => setIsDetailsModalOpen(false)}>Close Profile</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* DELETE ALERT */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete <b>{selectedUser?.fullName}'s</b> account and all associated progress.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end gap-3">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button variant="destructive" onClick={handleConfirmDelete} disabled={isSubmitting}>
              {isSubmitting ? "Deleting..." : "Confirm Delete"}
            </Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}