import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default function UpcomingDeadlines({ tasks }) {
    const upcomingTasks = tasks.filter(task => {
        const daysUntil = Math.ceil(
            (new Date(task.deadline) - new Date()) / (1000 * 60 * 60 * 24)
        );
        return daysUntil >= 0;
    });

    return (
        <div className="rounded-2xl border border-border bg-card backdrop-blur-xl p-6 shadow-lg">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Upcoming Deadlines</h2>
            <div className="space-y-3">
                {upcomingTasks.length > 0 ? (
                    upcomingTasks.map((task, index) => {
                        const goalDomain = task.goal?.domain || null;
                        const daysUntil = Math.ceil(
                            (new Date(task.deadline) - new Date()) / (1000 * 60 * 60 * 24)
                        );
                        const isUrgent = daysUntil <= 2;

                        return (
                            <motion.div
                                key={task.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.2, delay: index * 0.05 }}
                                className={`flex items-center justify-between rounded-lg border border-border bg-background/50 backdrop-blur-sm p-4 transition-all hover:bg-background/70 ${isUrgent ? "border-destructive/30 bg-destructive/5" : ""
                                    }`}
                            >
                                <div className="flex-1">
                                    <div className="font-semibold text-foreground">{task.title}</div>
                                    <div className="text-sm text-muted-foreground">{task.description}</div>
                                    {goalDomain && (
                                        <Badge variant="outline" className="mt-2 border-primary/30 text-primary">
                                            {goalDomain}
                                        </Badge>
                                    )}
                                </div>
                                <div className={`text-right font-semibold ${isUrgent ? "text-destructive" : "text-muted-foreground"}`}>
                                    <div>
                                        {daysUntil === 0 ? "Today" : daysUntil === 1 ? "Tomorrow" : `${daysUntil} days`}
                                    </div>
                                    <div className="text-xs font-normal" suppressHydrationWarning>
                                        {format(new Date(task.deadline), "MMM d, yyyy")}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })
                ) : (
                    <div className="py-8 text-center text-muted-foreground">No upcoming deadlines</div>
                )}
            </div>
        </div>
    );
}
