import { useState, useEffect } from "react"
import { Upload, ImageIcon, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function BadgeFormDialog({
    isOpen,
    onOpenChange,
    badge,
    goals,
    onSubmit,
    isSubmitting
}) {
    const isEditing = !!badge

    const [form, setForm] = useState({
        name: "",
        goalId: "",
        description: "",
    })
    const [imageFile, setImageFile] = useState(null)
    const [imagePreview, setImagePreview] = useState(null)
    const [error, setError] = useState("")

    useEffect(() => {
        if (isOpen) {
            if (isEditing) {
                setForm({
                    name: badge.name || "",
                    goalId: badge.goalId?.toString() || "",
                    description: badge.description || "",
                })
                const imgUrl = badge.iconPath
                    ? (badge.iconPath.startsWith('/')
                        ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${badge.iconPath}`
                        : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/image/${badge.iconPath}`)
                    : ""
                setImagePreview(imgUrl)
            } else {
                setForm({ name: "", goalId: "", description: "" })
                setImagePreview(null)
            }
            setImageFile(null)
            setError("")
        }
    }, [isOpen, isEditing, badge])

    useEffect(() => {
        return () => {
            if (imagePreview && imageFile) URL.revokeObjectURL(imagePreview)
        }
    }, [imagePreview, imageFile])

    const handleImageSelect = (e) => {
        const file = e.target.files?.[0]
        if (file) {
            setImageFile(file)
            setImagePreview(URL.createObjectURL(file))
        }
    }

    const handleSubmit = async () => {
        if (!form.name || !form.goalId || !form.description) {
            setError("Please fill all required fields")
            return
        }

        const formData = new FormData()
        formData.append("name", form.name)
        formData.append("goalId", form.goalId)
        formData.append("description", form.description)
        if (imageFile) {
            formData.append("image", imageFile)
        }

        const result = await onSubmit(formData)
        if (!result.success) {
            setError(result.error?.message || "Failed to save badge")
        } else {
            onOpenChange(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{isEditing ? "Edit Badge" : "Create New Badge"}</DialogTitle>
                    <DialogDescription>
                        {isEditing ? "Modify your achievement badge details." : "Add a new achievement badge."}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-2">
                    {error && <p className="text-sm text-destructive font-medium">{error}</p>}

                    <div className="flex justify-center">
                        <label className="cursor-pointer group relative flex flex-col items-center justify-center w-32 h-32 rounded-full border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50 transition-colors bg-muted/20 overflow-hidden">
                            {imagePreview ? (
                                <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                            ) : (
                                <div className="flex flex-col items-center text-muted-foreground group-hover:text-primary">
                                    {isEditing ? <ImageIcon className="size-6 mb-1" /> : <Upload className="size-6 mb-1" />}
                                    <span className="text-[10px]">{isEditing ? "Change Icon" : "Upload Icon"}</span>
                                </div>
                            )}
                            <input type="file" className="hidden" accept="image/*" onChange={handleImageSelect} />
                        </label>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2 col-span-2 sm:col-span-1">
                            <Label>Badge Name *</Label>
                            <Input
                                placeholder="e.g. Speed Runner"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2 col-span-2 sm:col-span-1">
                            <Label>Linked Goal *</Label>
                            <Select value={form.goalId} onValueChange={(val) => setForm({ ...form, goalId: val })}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select goal" />
                                </SelectTrigger>
                                <SelectContent>
                                    {goals && goals.map((g) => (
                                        <SelectItem key={g.id} value={g.id.toString()}>{g.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Description *</Label>
                        <Textarea
                            placeholder="What is this badge for?"
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isEditing ? "Save Changes" : "Create Badge"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
