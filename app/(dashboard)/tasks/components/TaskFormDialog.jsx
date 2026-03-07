"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";

export function TaskFormDialog({
    open,
    onOpenChange,
    isCreate,
    formData,
    setFormData,
    goals = [],
    onSubmit,
    isSubmitting
}) {

    const generateRandomKey = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setFormData(prev => ({ ...prev, taskKey: `TASK-${result}` }));
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-xl w-full h-[80vh] flex flex-col p-0 overflow-hidden rounded-xl">

                {/* HEADER */}
                <DialogHeader className="p-6 border-b shrink-0">
                    <DialogTitle>{isCreate ? "Create New Task" : "Edit Task"}</DialogTitle>
                    <DialogDescription>
                        Fill in the details below. Tasks with keys require students to enter the correct code. Assign XP points linearly mapping to task difficulty.
                    </DialogDescription>
                </DialogHeader>

                {/* SCROLLABLE CONTENT */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">

                    {/* Title */}
                    <div className="grid gap-2">
                        <Label htmlFor="title">Task Title</Label>
                        <Input
                            id="title"
                            className="rounded-xl shadow-sm"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            placeholder="e.g. Algebra Homework 1"
                        />
                    </div>

                    {/* Description */}
                    <div className="grid gap-2">
                        <Label htmlFor="desc">Description</Label>
                        <Textarea
                            id="desc"
                            className="rounded-xl shadow-sm resize-none"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Instructions for the students..."
                            rows={4}
                        />
                    </div>

                    {/* XP, Goal, Deadline */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="xpPoints">XP Points</Label>
                            <Input
                                id="xpPoints"
                                type="number"
                                min="0"
                                step="10"
                                className="rounded-xl shadow-sm"
                                value={formData.xpPoints}
                                onChange={e => setFormData({ ...formData, xpPoints: e.target.value })}
                                placeholder="0"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="goal">Linked Goal</Label>
                            <Select
                                value={String(formData.goalId || "no-goal")}
                                onValueChange={(val) => setFormData({ ...formData, goalId: val })}
                            >
                                <SelectTrigger id="goal" className="rounded-xl shadow-sm">
                                    <SelectValue placeholder="Select a goal" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="no-goal">No Goal Linked</SelectItem>
                                    {goals.map(g => (
                                        <SelectItem key={g.id} value={String(g.id)}>
                                            {g.title || g.name || g.domain || `Goal ${g.id}`}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="date">Deadline</Label>
                            <Input
                                id="date"
                                type="date"
                                className="rounded-xl shadow-sm"
                                value={formData.deadline}
                                onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Secret Key */}
                    <div className="bg-muted/30 p-4 rounded-xl border space-y-4">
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
                                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-2">
                                        <Input
                                            id="key"
                                            value={formData.taskKey}
                                            onChange={e => setFormData({ ...formData, taskKey: e.target.value })}
                                            placeholder="e.g. TASK-M2A4"
                                            className="bg-background flex-1 rounded-xl shadow-sm uppercase"
                                        />
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            className="rounded-xl shadow-sm gap-2 flex-shrink-0"
                                            onClick={generateRandomKey}
                                        >
                                            <Key className="size-4" />
                                            Generate
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* FOOTER */}
                <DialogFooter className="p-4 border-t bg-background flex justify-end gap-3 shrink-0">
                    <Button variant="outline" className="rounded-xl" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button onClick={onSubmit} disabled={isSubmitting} className="rounded-xl">
                        {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
                        {isCreate ? "Create Task" : "Save Changes"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
