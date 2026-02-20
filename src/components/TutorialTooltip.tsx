import React from "react"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

interface BaseTutorialTooltipProps {
  children: React.ReactNode
  side?: "top" | "right" | "bottom" | "left"
  delay?: number
}

interface SimpleTooltipProps extends BaseTutorialTooltipProps {
  variant?: "simple"
  content: string
  title?: string
}

interface StepsTooltipProps extends BaseTutorialTooltipProps {
  variant: "steps"
  title: string
  description?: string
  steps: string[]
}

interface DetailedTooltipProps extends BaseTutorialTooltipProps {
  variant: "detailed"
  title: string
  description: string
  note?: string
}

interface CustomTooltipProps extends BaseTutorialTooltipProps {
  variant: "custom"
  component: React.ReactNode
}

type TutorialTooltipProps =
  | SimpleTooltipProps
  | StepsTooltipProps
  | DetailedTooltipProps
  | CustomTooltipProps

export default function TutorialTooltip({
  children,
  side = "top",
  delay = 200,
  ...props
}: TutorialTooltipProps) {
  return (
    <HoverCard openDelay={delay} closeDelay={100}>
      <HoverCardTrigger asChild>{children}</HoverCardTrigger>
      <HoverCardContent
        side={side}
        className="w-80 p-0 bg-white border border-gray-200 shadow-lg"
        sideOffset={8}
      >
        {props.variant === "steps" ? (
          // Steps variant
          <div>
            <div className="px-4 py-3 border-b border-gray-100">
              <h4 className="font-medium text-gray-900 text-sm">
                {props.title}
              </h4>
              {props.description && (
                <p className="text-sm text-gray-600 mt-1">
                  {props.description}
                </p>
              )}
            </div>
            <div className="px-4 py-3">
              <ol className="space-y-2">
                {props.steps.map((step, index) => (
                  <li
                    key={index}
                    className="flex gap-2.5 text-sm text-gray-700"
                  >
                    <span className="font-medium text-gray-900 shrink-0">
                      {index + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : props.variant === "detailed" ? (
          // Detailed variant
          <div>
            <div className="px-4 py-3 border-b border-gray-100">
              <h4 className="font-medium text-gray-900 text-sm">
                {props.title}
              </h4>
            </div>
            <div className="px-4 py-3 space-y-3">
              <p className="text-sm text-gray-700 leading-relaxed">
                {props.description}
              </p>
              {props.note && (
                <div className="pt-2 border-t border-gray-100">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    💡 {props.note}
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : props.variant === "custom" ? (
          // Custom variant
          <div>{props.component}</div>
        ) : (
          // Simple variant (default)
          <div className="px-4 py-3">
            {props.title && (
              <h4 className="font-medium text-gray-900 text-sm mb-2">
                {props.title}
              </h4>
            )}
            <p className="text-sm text-gray-600 leading-relaxed">
              {props.content}
            </p>
          </div>
        )}
      </HoverCardContent>
    </HoverCard>
  )
}
