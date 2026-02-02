"use client"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { UseMutationResult } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"

type DeleteDialogProps<TData = unknown, TVariables = unknown> = {
  isOpen: boolean
  onClose: () => void
  mutation: UseMutationResult<TData, unknown, TVariables>
  variables?: TVariables
  title?: string
  description?: string
  confirmText?: string
  onSuccess?: () => void
}

export function DeleteDialog<TData, TVariables>({
  isOpen,
  onClose,
  mutation,
  variables,
  title = "Delete item",
  description = "This action cannot be undone. This will permanently delete the item.",
  confirmText = "Delete",
  onSuccess,
}: DeleteDialogProps<TData, TVariables>) {
  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault()

    mutation.mutate(variables as TVariables, {
      onSuccess: () => {
        onSuccess?.()
        onClose()
      },
    })
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Reset mutation state when closing
      mutation.reset()
      onClose()
    }
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={mutation.isPending}>
            Cancel
          </AlertDialogCancel>
          <Button
            variant="destructive"
            className="bg-destructive text-white hover:bg-destructive/90"
            onClick={handleDelete}
            disabled={mutation.isPending}
          >
            {mutation.isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {confirmText}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
