import { Filter } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TaskFilters() {
    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-6 pt-4 justify-end">
            <Button
                variant="outline"
                className="rounded-xl shadow-sm gap-2 border-muted-foreground/20 hover:bg-accent/50 transition-all sm:w-auto w-full"
            >
                <Filter className="size-4" />
                Filters
            </Button>
        </div>
    )
}
