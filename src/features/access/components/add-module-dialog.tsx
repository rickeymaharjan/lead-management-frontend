import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { createModuleSchema, CreateModuleInput } from "../types/access-schemas"

import { useAddModule, useUpdateModule } from "../queries/access-queries"
import { useEffect } from "react"
import { ModuleResponse } from "../types/access-types"

interface AddDialogProps {
  isOpen: boolean
  onClose: () => void
  module?: ModuleResponse | null
}

export function AddModuleDialog({ isOpen, onClose, module }: AddDialogProps) {
  const isEditMode = !!module

  const form = useForm<CreateModuleInput>({
    resolver: zodResolver(createModuleSchema),
    defaultValues: {
      name: "",
      code: "",
      description: "",
    },
    mode: "onSubmit",
  })

  const { mutate: addmodule, isPending: isAdding } = useAddModule()
  const { mutate: updatemodule, isPending: isUpdating } = useUpdateModule()

  const submitting = isAdding || isUpdating

  // Prefill form when editing
  useEffect(() => {
    if (isOpen) {
      form.reset(
        module ?? {
          name: "",
          description: "",
          code: "",
        }
      )
    }
  }, [isOpen, module, form])

  async function onSubmit(data: CreateModuleInput) {
    const payload = {
      ...data,
      code: data.code.toLowerCase().trim(),
      name: data.name.trim(),
    }

    if (isEditMode && module) {
      updatemodule(
        { id: module.id, ...payload },
        {
          onSuccess: () => {
            form.reset()
            onClose()
          },
        }
      )
    } else {
      addmodule(payload, {
        onSuccess: () => {
          form.reset()
          onClose()
        },
      })
    }
  }

  const handleClose = () => {
    form.reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>
                {isEditMode ? "Edit Module" : "Add Module"}
              </DialogTitle>
              <DialogDescription>
                {isEditMode
                  ? "Update the module details. The module code cannot be changed."
                  : "Create a new module to organize permissions. A module represents a system feature (e.g., Users, Content, Reports)."}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              {/* Module Code */}
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Code</FormLabel>
                    <FormControl>
                      <Input
                        disabled={isEditMode}
                        placeholder="eg., users, content, reports"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Used in permission keys like "users:create"
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Module Name</FormLabel>
                    <FormControl>
                      <Input placeholder="eg., User Management" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe this resource and its purpose..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>

              <Button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
