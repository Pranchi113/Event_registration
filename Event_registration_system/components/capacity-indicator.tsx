import type React from "react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Users, AlertTriangle } from "lucide-react"

interface CapacityIndicatorProps {
  registered: number
  capacity: number
  showProgress?: boolean
  size?: "sm" | "md" | "lg"
}

export function CapacityIndicator({ registered, capacity, showProgress = true, size = "md" }: CapacityIndicatorProps) {
  const percentage = (registered / capacity) * 100
  const available = capacity - registered
  const isAlmostFull = available <= 5 && available > 0
  const isFull = available <= 0

  const sizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }

  return (
    <div className="space-y-2">
      <div className={`flex items-center justify-between ${sizeClasses[size]}`}>
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium">
            {registered} / {capacity} registered
          </span>
        </div>
        <div className="flex items-center gap-2">
          {isFull && (
            <Badge variant="destructive" className="text-xs">
              Full
            </Badge>
          )}
          {isAlmostFull && (
            <Badge variant="outline" className="text-xs flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Almost Full
            </Badge>
          )}
          {!isFull && !isAlmostFull && available <= 10 && (
            <Badge variant="secondary" className="text-xs">
              {available} spots left
            </Badge>
          )}
        </div>
      </div>

      {showProgress && (
        <div className="space-y-1">
          <Progress
            value={percentage}
            className="h-2"
            style={
              {
                "--progress-background": isFull
                  ? "hsl(var(--destructive))"
                  : isAlmostFull
                    ? "hsl(var(--chart-3))"
                    : "hsl(var(--primary))",
              } as React.CSSProperties
            }
          />
          <div className={`text-right ${sizeClasses[size]} text-muted-foreground`}>
            {percentage.toFixed(0)}% capacity
          </div>
        </div>
      )}
    </div>
  )
}
