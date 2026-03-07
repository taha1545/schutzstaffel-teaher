import { motion } from "framer-motion"
import { Key, Calendar, Users, Edit2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"

export function TaskCard({ task, index, onAssign, onEdit, onDelete }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group relative flex flex-col sm:flex-row gap-4 p-5 rounded-xl border bg-card/80 backdrop-blur-md shadow-sm hover:shadow-md transition-all"
        >
            {/* Status Indicator Stripe */}
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl ${task.isUsedKey ? "bg-amber-500" : "bg-blue-500"}`} />

            <div className="flex-1 space-y-2 pl-2">
                <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{task.title}</h3>
                    {task.isUsedKey && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">
                            <Key className="size-3 mr-1" /> Key Protected
                        </span>
                    )}
                    {task.xpPoints > 0 && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                            +{task.xpPoints} XP
                        </span>
                    )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {task.description}
                </p>

                <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
                    {task.deadline && (
                        <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-md">
                            <Calendar className="size-3.5" />
                            <span>Due: {format(new Date(task.deadline), "MMM d, yyyy")}</span>
                        </div>
                    )}
                    <div className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-md">
                        <Users className="size-3.5" />
                        <span>{task.assignments?.length || 0} Assigned</span>
                    </div>
                </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-center gap-2 border-t sm:border-t-0 sm:border-l pt-4 sm:pt-0 sm:pl-4 mt-2 sm:mt-0">
                <Button
                    size="sm"
                    variant="default"
                    className="w-full sm:w-auto gap-2 rounded-xl shadow-sm"
                    onClick={() => onAssign(task)}
                >
                    <Users className="size-4" /> Assign
                </Button>
                <div className="flex gap-2 w-full sm:w-auto">
                    <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 rounded-xl shadow-sm"
                        onClick={() => onEdit(task)}
                    >
                        <Edit2 className="size-4" />
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 rounded-xl shadow-sm text-destructive hover:bg-destructive/10 border-destructive/20"
                        onClick={() => onDelete(task)}
                    >
                        <Trash2 className="size-4" />
                    </Button>
                </div>
            </div>
        </motion.div>
    )
}
