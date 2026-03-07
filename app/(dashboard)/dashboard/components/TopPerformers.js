import { motion } from "framer-motion"
import { Award } from "lucide-react"

export default function TopPerformers({ topStudents }) {
    return (
        <div className="rounded-2xl border border-border bg-card backdrop-blur-xl p-6 shadow-lg">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                <Award className="size-5 text-primary" />
                Top Performers This Week
            </h2>
            <div className="space-y-3">
                {topStudents.map((student, index) => (
                    <motion.div
                        key={student.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.1 }}
                        className={`flex items-center justify-between rounded-lg border border-border bg-background/50 backdrop-blur-sm p-4 transition-all hover:bg-background/70 ${index === 0 ? "border-primary/30" : ""
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <div
                                className={`flex size-10 items-center justify-center rounded-full font-bold text-white shadow-md ${index === 0 ? "bg-primary" : index === 1 ? "bg-muted" : "bg-amber-600"
                                    }`}
                            >
                                {index + 1}
                            </div>
                            <div>
                                <div className="font-semibold text-foreground">{student.fullName}</div>
                                <div className="text-sm text-muted-foreground">{student.grade}</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-foreground">{student.xpPoints ?? student.xp ?? 0} XP</div>
                            <div className="text-xs text-muted-foreground">{student.completedCount ?? student.completed ?? 0} tasks</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
