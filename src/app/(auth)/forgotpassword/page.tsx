"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form"
import { Mail, CheckCircle2, ArrowLeft } from "lucide-react"
import * as z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useResetPassword } from "@/features/auth/queries/auth-queries"
import Link from "next/link"

const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email"),
})

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>

export default function ForgotPasswordPage() {
  const [isSuccess, setIsSuccess] = useState(false)

  const form = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  })

  const { mutate: resetPassword, isPending } = useResetPassword()

  const onSubmit = async (data: ForgotPasswordForm) => {
    resetPassword(data, {
      onSuccess: () => {
        setIsSuccess(true)
      },
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-slate-100 to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-4">
      <div className="w-full max-w-md">
        <Card className="border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-slate-950/50">
          {!isSuccess && (
            <CardHeader className="space-y-3 text-center pb-6">
              <div className="mx-auto w-14 h-14 bg-linear-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-2xl flex items-center justify-center mb-2 shadow-inner">
                <Mail className="w-7 h-7 text-slate-700 dark:text-slate-300" />
              </div>
              <CardTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Forgot Password?
              </CardTitle>
              <CardDescription className="text-base text-slate-600 dark:text-slate-400">
                No worries, we'll send you reset instructions
              </CardDescription>
            </CardHeader>
          )}
          <CardContent className="pb-8">
            {isSuccess ? (
              <div className="text-center py- space-y-5">
                <div className="mx-auto w-20 h-20 bg-linear-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/50 dark:to-emerald-900/30 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200/50 dark:shadow-emerald-950/30">
                  <CheckCircle2 className="w-11 h-11 text-emerald-600 dark:text-emerald-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                    Check Your Email
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
                    We've sent password reset instructions to your email address
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-500">
                    Don't see it ? Check your spam folder
                  </p>
                </div>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 transition-colors mt-4"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to login
                </Link>
              </div>
            ) : (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-700 dark:text-slate-300 font-medium">
                          Email Address
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="name@example.com"
                            className="h-11 border-slate-300 dark:border-slate-700 focus-visible:ring-slate-400 dark:focus-visible:ring-slate-600"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="space-y-4">
                    <Button
                      type="submit"
                      className="w-full h-11 bg-slate-900 hover:bg-slate-800 dark:bg-slate-50 dark:hover:bg-slate-200 text-slate-50 dark:text-slate-900 font-medium shadow-md transition-all"
                      disabled={isPending}
                    >
                      {isPending ? "Sending..." : "Send Reset Link"}
                    </Button>
                    <Link
                      href="/login"
                      className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to login
                    </Link>
                  </div>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
