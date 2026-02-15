"use client"

import { useState, useEffect } from "react"
import { Save, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  getTeacher,
  updateTeacher,
  updatePassword,
} from "@/services/teacherService"

export default function SettingsPage() {
  // --- State Declarations ---
  const [teacherId, setTeacherId] = useState(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [pwUpdating, setPwUpdating] = useState(false)
  const [message, setMessage] = useState({ text: "", type: "" })
  const [orginalEmail, setOrginalEmail] = useState("")
  //
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  // 
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const data = await getTeacher()
        // 
        const t = data.teacher;
        if (t) {
          setTeacherId(t.id)
          setName(t.name || "")
          setEmail(t.email || "")
          setOrginalEmail(t.email || "")
        }
      } catch (err) {
        console.error("Failed to load teacher", err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleSaveProfile = async () => {
    //
    if (!teacherId) return;
    setSaving(true);
    setMessage({ text: "", type: "" });
    //
    try {
      const payload = {};
      if (name) payload.name = name;
      if (email && email !== orginalEmail) payload.email = email;
      await updateTeacher(teacherId, payload);
      //
      setMessage({ text: "Profile updated successfully!", type: "success" });
    } catch (err) {
      console.error(err);
      setMessage({ text: "Failed to update profile", type: "error" });
    } finally {
      setSaving(false);
    }
  };


  const handleUpdatePassword = async () => {
    if (!teacherId) return
    if (!currentPassword || !newPassword || newPassword !== confirmPassword) {
      setMessage({ text: "Please provide matching new passwords", type: "error" })
      return
    }
    setPwUpdating(true)
    setMessage({ text: "", type: "" })
    try {
      await updatePassword({ email, password: newPassword });
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
      setMessage({ text: "Password updated successfully!", type: "success" })
    } catch (err) {
      console.error(err)
      setMessage({ text: "Failed to update password", type: "error" })
    } finally {
      setPwUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="animate-spin text-primary size-8" />
      </div>
    )
  }

  return (
    <div className="space-y-6 relative z-10 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      {message.text && (
        <div className={`p-3 rounded-lg text-sm font-medium ${message.type === "success" ? "bg-green-500/10 text-green-500 border border-green-500/20" : "bg-destructive/10 text-destructive border border-destructive/20"
          }`}>
          {message.text}
        </div>
      )}

      <div className="space-y-6">
        {/* Profile Section */}
        <div className="rounded-2xl border border-border bg-card backdrop-blur-xl p-6 shadow-lg">
          <h2 className="mb-4 text-lg font-bold text-foreground">Profile Information</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground font-medium">Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="bg-background border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground font-medium">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-background border-border"
              />
            </div>
            <Button
              onClick={handleSaveProfile}
              disabled={saving}
              className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              Save Changes
            </Button>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Password Section */}
        <div className="rounded-2xl border border-border bg-card backdrop-blur-xl p-6 shadow-lg">
          <h2 className="mb-4 text-lg font-bold text-foreground">Change Password</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password" className="text-foreground font-medium">Current Password</Label>
              <Input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="bg-background border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password" className="text-foreground font-medium">New Password</Label>
              <Input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="bg-background border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password" className="text-foreground font-medium">Confirm New Password</Label>
              <Input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="bg-background border-border"
              />
            </div>
            <Button
              onClick={handleUpdatePassword}
              disabled={pwUpdating}
              className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {pwUpdating ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              Update Password
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}