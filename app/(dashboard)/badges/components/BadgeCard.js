import { motion } from "framer-motion"
import { Award, Edit2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image";

export function BadgeCard({ badge, index, goals, onEdit, onDelete }) {
    const goalName = goals?.find(g => g.id === badge.goalId)?.name || `Goal ID: ${badge.goalId}`;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition-all duration-300"
        >
            <div className="p-6 flex flex-col items-center text-center space-y-4">
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-b from-primary/10 to-primary/5 p-4 flex items-center justify-center shadow-inner">
                    {badge.iconPath ? (
                        <img
                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/${badge.iconPath}`}
                            className="w-full h-full object-contain drop-shadow-sm"
                            alt={badge.name}
                        />
                    ) : (
                        <div className="text-gray-400">No Icon</div>
                    )}
                </div>


                <div className="space-y-1 w-full">
                    <h3 className="font-bold text-lg text-foreground truncate">{badge.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 min-h-[2.5em]">
                        {badge.description}
                    </p>
                </div>

                <div className="w-full pt-4 border-t border-border mt-2">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Linked Goal</span>
                        <span className="font-semibold text-primary truncate max-w-[120px]" title={goalName}>
                            {goalName}
                        </span>
                    </div>
                </div>
            </div>

            <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                <Button size="sm" variant="secondary" className="shadow-sm" onClick={() => onEdit(badge)}>
                    <Edit2 className="size-3 mr-1" /> Edit
                </Button>
                <Button size="sm" variant="destructive" className="shadow-sm" onClick={() => onDelete(badge)}>
                    <Trash2 className="size-3 mr-1" /> Delete
                </Button>
            </div>
        </motion.div>
    )
}
