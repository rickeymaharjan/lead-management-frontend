import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export function DefaultFallback() {
  const router = useRouter()
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center space-y-1 max-w-xl flex flex-col justify-center items-center">
        <img
          src="/illustrations/guard-1.png"
          height={200}
          width={200}
          alt="Access Denied"
          className=""
        />
        <h1 className="text-xl font-semibold">Access Denied</h1>
        <p className="text-muted-foreground text-sm">
          Oops! It looks like you don't have the required permissions to access
          this page. If you think this is an error, please reach out to support.
        </p>

        <Link
          href="mailto:support@company.com"
          className="text-primary hover:underline inline-flex items-center gap-1 text-sm"
        >
          support@company.com
        </Link>

        <Button
          onClick={() => router.back()}
          className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
        >
          <ArrowLeft></ArrowLeft>
          Go Back
        </Button>
      </div>
    </div>
  )
}
