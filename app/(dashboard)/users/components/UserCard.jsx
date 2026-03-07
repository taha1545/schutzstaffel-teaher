import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Flame, Trophy, CheckCircle2, Clock, Loader2 } from "lucide-react";

export function UserCard({ userDetails, loading, onClose }) {
    const getInitials = (name) =>
        name?.split(" ").map((n) => n[0]).join("") || "U";

    if (loading) {
        return (
            <div className="p-20 flex justify-center">
                <Loader2 className="animate-spin text-primary" size={36} />
            </div>
        );
    }

    if (!userDetails?.user) return null;

    const { user, summary, pendingTasks, completedTasks } = userDetails;

    return (
        <div className="flex flex-col w-full max-w-3xl bg-background rounded-lg shadow-lg overflow-hidden h-[80vh]">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground">
                <div className="flex items-center gap-4">
                    <Avatar className="w-16 h-16 border-2 border-primary-foreground/30">
                        <AvatarFallback className="bg-white/20 text-xl">
                            {getInitials(user.fullName)}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <h2 className="text-2xl font-bold">{user.fullName}</h2>
                        <p className="text-sm opacity-80">{user.email}</p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="bg-white/10 p-3 rounded-lg text-center">
                        <Flame className="mx-auto mb-1 text-orange-400" size={20} />
                        <div className="text-xs opacity-70">Streak</div>
                        <div className="font-bold">{user.currentStreak} Days</div>
                    </div>
                    <div className="bg-white/10 p-3 rounded-lg text-center">
                        <Trophy className="mx-auto mb-1 text-yellow-400" size={20} />
                        <div className="text-xs opacity-70">XP Points</div>
                        <div className="font-bold">{user.xpPoints}</div>
                    </div>
                    <div className="bg-white/10 p-3 rounded-lg text-center">
                        <CheckCircle2 className="mx-auto mb-1 text-green-400" size={20} />
                        <div className="text-xs opacity-70">Level</div>
                        <div className="font-bold">{user.level}</div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="flex-1 flex flex-col p-6 overflow-hidden">
                <TabsList className="grid w-full grid-cols-2 border-b">
                    <TabsTrigger value="overview">Progress Overview</TabsTrigger>
                    <TabsTrigger value="tasks">Task History</TabsTrigger>
                </TabsList>

                {/* Overview Tab */}
                <TabsContent value="overview" className="pt-4 overflow-y-auto flex-1 space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Completion Rate</span>
                            <span className="font-bold">{summary?.percentage}%</span>
                        </div>
                        <Progress value={summary?.percentage} className="h-3 rounded-full" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="border rounded-lg p-3 text-center bg-white/5">
                            <p className="text-xs text-muted-foreground uppercase">Completed</p>
                            <p className="text-2xl font-bold text-green-600">{summary?.completed}</p>
                        </div>
                        <div className="border rounded-lg p-3 text-center bg-white/5">
                            <p className="text-xs text-muted-foreground uppercase">Pending</p>
                            <p className="text-2xl font-bold text-yellow-600">{summary?.pending}</p>
                        </div>
                    </div>
                </TabsContent>

                {/* Tasks Tab */}
                <TabsContent value="tasks" className="pt-4 overflow-y-auto flex-1 space-y-2">
                    {pendingTasks?.map((t, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between p-3 border rounded hover:bg-accent/20 transition"
                        >
                            <div className="flex-1">
                                <span className="flex items-center gap-2 font-medium">
                                    <Clock className="text-yellow-500" size={16} /> {t.task?.title}
                                </span>
                                <p className="text-xs text-muted-foreground mt-1">{t.task?.description}</p>
                            </div>
                            <Badge variant="secondary" className="ml-2">
                                Pending
                            </Badge>
                        </div>
                    ))}

                    {completedTasks?.map((t, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between p-3 border rounded  hover:bg-green-100/50 transition"
                        >
                            <div className="flex-1">
                                <span className="flex items-center gap-2 font-medium">
                                    <CheckCircle2 className="text-green-500" size={16} /> {t.task?.title}
                                </span>
                                <p className="text-xs text-muted-foreground mt-1">{t.task?.description}</p>
                            </div>
                            <Badge className="bg-green-500 ml-2">Done</Badge>
                        </div>
                    ))}

                    {!pendingTasks?.length && !completedTasks?.length && (
                        <p className="text-center text-sm text-muted-foreground py-8">
                            No tasks assigned yet
                        </p>
                    )}
                </TabsContent>
            </Tabs>

            {/* Footer */}
            <div className="p-4 border-t bg-muted/20 flex justify-end">
                <Button variant="outline" onClick={onClose}>
                    Close Profile
                </Button>
            </div>
        </div>
    );
}
