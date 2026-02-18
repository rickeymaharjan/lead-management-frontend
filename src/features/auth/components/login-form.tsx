"use client"

import { useState } from "react"
import { toast } from "sonner"
import { GalleryVerticalEnd, Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

// Hooks
import { useLoginForm } from "../hooks/use-login-form"
import { useLogin } from "../queries/auth-queries"

// Types
import { LoginInput } from "../types/auth-schemas"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)

  const form = useLoginForm()
  const { mutate: login, isPending, error } = useLogin()

  const onSubmit = (data: LoginInput) => {
    login(data, {
      onSuccess: (response) => {
        router.push("/")
      },
      onError: (error) => {
        console.log("Login error:", error)
      },
    })

    // toast.success("Logged in successfully!", {
    //   duration: 1000,
    // })
    // router.push("/")
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="text-sm text-red-700">{error.message}</div>
        </div>
      )}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <a
              href="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100">
                <GalleryVerticalEnd className="h-6 w-6" />
              </div>
              <span className="sr-only">Nexus</span>
            </a>
            <h1 className="text-xl font-bold">Welcome to Lead Flow</h1>
            <p className="text-muted-foreground text-xs tracking-wide uppercase">
              By FIDO IT Solutions Pvt. Ltd.
            </p>
          </div>

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="m@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" disabled={isPending}>
            Login
          </Button>
        </form>
      </Form>
      <div className="text-center">
        <Link
          href="/forgotpassword"
          className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
        >
          Forgot your password?
        </Link>
      </div>
    </div>
  )
}
