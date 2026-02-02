import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import NotFoundImage from "../../public/illustrations/notfound-1.png"

interface NotFoundProps {
  title?: string
  description?: string
  href?: string
  buttonText?: string
}

export default function NotFound({
  title = "404 - Page Not Found",
  description = "Could not find requested resource",
  href = "/",
  buttonText = "Go Home",
}: NotFoundProps = {}) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center space-y-1 max-w-xl flex flex-col justify-center items-center">
        <Image
          src={NotFoundImage}
          alt="Access Denied"
          width={200}
          height={200}
          priority
        />
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="text-muted-foreground text-sm">{description}</p>
        <Link className="w-full" href={href}>
          <Button className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
            {buttonText}
          </Button>
        </Link>
      </div>
    </div>
  )
}
