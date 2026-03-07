"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { getSocket } from "@/lib/socket";

export default function RecentActivity({ initialTasks = [] }) {
    const [recentTasks, setRecentTasks] = useState(
        initialTasks.map((t) => ({ ...t, type: "task" }))
    );

    useEffect(() => {
        const token = localStorage.getItem("token");
        const socket = getSocket({ token });
        socket.connect();
        //
        socket.on("connect", () => { });
        //
        socket.on("task:completed", (task) => {
            setRecentTasks((prev) => [{ ...task, type: "task" }, ...prev].slice(0, 5));
        });
        //
        socket.on("badge:earned", (badge) => {
            setRecentTasks((prev) => [{ ...badge, type: "badge" }, ...prev].slice(0, 5));
        });
        //
        return () => {
            socket.off("task:completed");
            socket.off("badge:earned");
            socket.disconnect();
        };
    }, []);


    return (
        <div className="rounded-2xl border border-border bg-card backdrop-blur-xl p-6 shadow-lg">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Recent Activity</h2>
            <div className="space-y-3">
                {recentTasks.length > 0 ? (
                    recentTasks.map((item, index) => (
                        <motion.div
                            key={item.id ?? index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2, delay: index * 0.05 }}
                            className="flex items-center justify-between rounded-lg border border-border bg-background/50 backdrop-blur-sm p-3 transition-all hover:bg-background/70"
                        >
                            <div className="flex-1">
                                <div className="font-medium text-foreground">
                                    {item.type === "badge"
                                        ? `Badge Earned: ${item.name}`
                                        : `Task Completed: ${item.title}`}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {item.description ?? ""}
                                </div>
                                {item.deadline && item.type === "task" && (
                                    <div className="mt-1 text-xs text-muted-foreground">
                                        {format(new Date(item.deadline), "MMM d, h:mm a")}
                                    </div>
                                )}
                            </div>
                            <Badge className="bg-muted text-muted-foreground border">
                                {item.type === "badge" ? "Badge" : "Task"}
                            </Badge>
                        </motion.div>
                    ))
                ) : (
                    <div className="py-8 text-center text-muted-foreground">No recent activity</div>
                )}
            </div>
        </div>
    );
}
