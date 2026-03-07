"use client";

import React, { useMemo } from "react";
import { Loader2, Search, CheckSquare, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const GRADES = [
    "ING-1",
    "ING-2",
    "ING-3",
    "ING-4",
    "ING-5",
    "L-1",
    "L-2",
    "L-3",
    "M-1",
    "M-2",
];

export function AssignTaskDialog({
    open,
    onOpenChange,
    selectedTask,
    assignSearch,
    setAssignSearch,
    assignGrade,
    setAssignGrade,
    assignDomain,
    setAssignDomain,
    goals,
    assignUsers,
    selectedUserIds,
    toggleUserSelection,
    toggleAllUsers,
    handleAssignSubmit,
    isSubmitting,
    loadingUsers,
}) {
    const uniqueDomains = useMemo(
        () =>
            Array.from(new Set(goals?.map((g) => g.domain).filter(Boolean) || [])),
        [goals]
    );

    const isAllSelected =
        assignUsers.length > 0 && selectedUserIds.length === assignUsers.length;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="flex flex-col h-[80vh] sm:max-w-2xl p-0 overflow-hidden">

                {/* HEADER */}
                <div className="p-6 border-b bg-background shrink-0">
                    <DialogHeader className="mb-4">
                        <DialogTitle className="flex items-center gap-2 text-lg font-semibold">
                            <Users className="size-5 text-primary" />
                            Assign Task
                        </DialogTitle>

                        <DialogDescription className="text-sm">
                            Assign{" "}
                            <span className="font-semibold text-foreground">
                                {selectedTask?.title}
                            </span>{" "}
                            to students
                        </DialogDescription>
                    </DialogHeader>

                    {/* Filters */}
                    <div className="grid grid-cols-12 gap-2">
                        {/* Search */}
                        <div className="col-span-6 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                            <Input
                                placeholder="Search name or email..."
                                className="pl-9 h-9"
                                value={assignSearch}
                                onChange={(e) => setAssignSearch(e.target.value)}
                            />
                        </div>

                        {/* Grade */}
                        <div className="col-span-3">
                            <Select value={assignGrade} onValueChange={setAssignGrade}>
                                <SelectTrigger className="h-9 bg-background">
                                    <SelectValue placeholder="Grade" />
                                </SelectTrigger>

                                <SelectContent className="bg-background">
                                    <SelectItem value="all">All Grades</SelectItem>
                                    {GRADES.map((g) => (
                                        <SelectItem key={g} value={g}>
                                            {g}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Domain */}
                        <div className="col-span-3">
                            <Select value={assignDomain} onValueChange={setAssignDomain}>
                                <SelectTrigger className="h-9 bg-background">
                                    <SelectValue placeholder="Domain" />
                                </SelectTrigger>

                                <SelectContent className="bg-background">
                                    <SelectItem value="all">All Domains</SelectItem>
                                    {uniqueDomains.map((d) => (
                                        <SelectItem key={d} value={d}>
                                            {d}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                {/* SELECT BAR */}
                <div className="px-6 py-3 border-b bg-muted/40 flex items-center justify-between shrink-0">
                    <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={toggleAllUsers}
                    >
                        <Checkbox checked={isAllSelected} />
                        <span className="text-xs font-semibold uppercase text-muted-foreground">
                            {isAllSelected
                                ? "Deselect All"
                                : `Select Visible (${assignUsers.length})`}
                        </span>
                    </div>

                    <Badge variant="secondary">
                        {selectedUserIds.length} Selected
                    </Badge>
                </div>

                {/* USER LIST */}
                <div className="flex-1 min-h-0 overflow-hidden">
                    <ScrollArea className="h-full w-full pr-4 scroll-left" style={{ direction: "rtl" }}>
                        <div className="p-3 space-y-1" style={{ direction: "ltr" }}>
                            {loadingUsers && (
                                <div className="flex flex-col items-center justify-center py-20 gap-3">
                                    <Loader2 className="animate-spin size-8 text-primary" />
                                    <p className="text-sm text-muted-foreground">
                                        Loading student directory...
                                    </p>
                                </div>
                            )}

                            {!loadingUsers && assignUsers.length === 0 && (
                                <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
                                    <Search className="size-10 mb-2" />
                                    <p className="text-sm font-medium">No students found</p>
                                </div>
                            )}

                            {!loadingUsers &&
                                assignUsers.map((user) => (
                                    <UserRow
                                        key={user.id}
                                        user={user}
                                        isSelected={selectedUserIds.includes(user.id)}
                                        onToggle={() => toggleUserSelection(user.id)}
                                    />
                                ))}
                        </div>
                    </ScrollArea>
                </div>
                {/* FOOTER */}
                <DialogFooter className="p-4 border-t bg-background shrink-0 flex justify-end gap-3">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onOpenChange(false)}
                    >
                        Cancel
                    </Button>

                    <Button
                        size="sm"
                        onClick={handleAssignSubmit}
                        disabled={isSubmitting || selectedUserIds.length === 0}
                    >
                        {isSubmitting ? (
                            <Loader2 className="animate-spin size-4 mr-2" />
                        ) : (
                            <CheckSquare className="size-4 mr-2" />
                        )}
                        Assign Students
                    </Button>
                </DialogFooter>

            </DialogContent>
        </Dialog>
    );
}



function UserRow({ user, isSelected, onToggle }) {
    return (
        <div
            onClick={onToggle}
            className={`flex items-center gap-3 px-3 py-2 rounded-md border cursor-pointer transition-all
      ${isSelected
                    ? "bg-primary/10 border-primary/30"
                    : "hover:bg-muted border-transparent"
                }`}
        >
            <Checkbox checked={isSelected} />

            <div className="flex-1 flex items-center justify-between min-w-0">
                <div className="flex flex-col min-w-0">
                    <span className="text-sm font-medium truncate">
                        {user.fullName || user.username}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                        {user.email}
                    </span>
                </div>

                <Badge
                    variant={isSelected ? "default" : "outline"}
                    className="text-[10px]"
                >
                    {user.grade || "N/A"}
                </Badge>
            </div>
        </div>
    );
}