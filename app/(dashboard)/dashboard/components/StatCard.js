import { Users, Target, CheckCircle2, Clock } from "lucide-react"

export default function StatCard({ label, value, hint, icon: Icon, color = "blue" }) {
    const colorClasses = {
        blue: "border-primary/30 text-primary",
        red: "border-destructive/30 text-destructive",
    }
    const iconColorClasses = {
        blue: "text-primary",
        red: "text-destructive",
    }

    return (
        <div className={`relative overflow-hidden rounded-2xl border border-border bg-card backdrop-blur-xl ${colorClasses[color]} p-5 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02]`}>
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />
            <div className="relative flex items-start justify-between">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        {Icon && <Icon className={`size-5 ${iconColorClasses[color]}`} />}
                        <div className="text-sm font-medium text-muted-foreground">{label}</div>
                    </div>
                    <div className="text-3xl font-bold text-foreground">{value}</div>
                    {hint && <div className="mt-2 text-xs text-muted-foreground">{hint}</div>}
                </div>
            </div>
        </div>
    )
}
