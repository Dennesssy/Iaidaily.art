import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /* Raised buttons - filled, prominent */
        default:
          "bg-primary text-primary-foreground border border-primary shadow-md hover:shadow-lg hover:brightness-110 active:shadow-sm active:translate-y-0.5",
        
        /* Suppressed buttons - outline, secondary */
        outline:
          "border border-border bg-card/40 text-foreground hover:bg-card/70 hover:border-border/80 active:bg-card shadow-sm hover:shadow-md",
        
        /* Secondary - subtle raised */
        secondary:
          "bg-secondary text-secondary-foreground border border-secondary-border shadow-sm hover:shadow-md hover:brightness-105 active:shadow-xs active:translate-y-0.5",
        
        /* Destructive - prominent red */
        destructive:
          "bg-destructive text-destructive-foreground border border-destructive-border shadow-md hover:shadow-lg hover:brightness-110 active:shadow-sm active:translate-y-0.5",
        
        /* Ghost - minimal, no shadow */
        ghost: "border border-transparent text-foreground hover:bg-card/50 active:bg-card/70 transition-colors",
        
        /* Link variant */
        link: "text-primary underline-offset-4 hover:underline border-transparent",
      },
      size: {
        default: "min-h-10 px-5 py-2.5",
        sm: "min-h-8 px-3.5 text-xs",
        lg: "min-h-11 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
