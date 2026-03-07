import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"

export function DeleteBadgeDialog({ isOpen, onOpenChange, onConfirm, isDeleting }) {
    const handleConfirm = async () => {
        const result = await onConfirm()
        if (result && result.success) {
            onOpenChange(false)
        }
    }

    return (
        <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Delete Badge</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. The badge will be permanently deleted.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="flex justify-end gap-2 mt-4">
                    <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
                    <Button variant="destructive" disabled={isDeleting} onClick={handleConfirm} className="gap-2">
                        {isDeleting && <Loader2 className="size-4 animate-spin" />}
                        {isDeleting ? "Deleting..." : "Delete"}
                    </Button>
                </div>
            </AlertDialogContent>
        </AlertDialog>
    )
}
