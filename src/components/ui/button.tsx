import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all outline-none select-none focus-visible:border-[#0D5C63] focus-visible:ring-2 focus-visible:ring-[#0D5C63]/30 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#0D5C63] text-white hover:bg-[#093B40]",
        primary: "bg-[#0D5C63] text-white hover:bg-[#093B40]",
        outline:
          "border-[#DCE4E2] bg-white text-[#162226] hover:bg-[#F7F8F5]",
        secondary:
          "bg-[#1F7A63] text-white hover:bg-[#175D4B]",
        ghost:
          "text-[#55666B] hover:bg-[#E4F3EF] hover:text-[#0D5C63]",
        destructive:
          "bg-[#C84B4B] text-white hover:bg-[#a63a3a]",
        link: "text-[#0D5C63] underline-offset-4 hover:underline",
        white: "bg-white text-[#0D5C63] hover:bg-[#E4F3EF] shadow-xs font-semibold",
      },
      size: {
        default: "h-10 gap-2 px-4",
        xs: "h-6 gap-1 rounded-md px-2 text-xs",
        sm: "h-8 gap-1.5 rounded-md px-3 text-xs",
        md: "h-10 gap-2 px-4 text-sm",
        lg: "h-12 gap-2.5 px-6 text-base",
        icon: "size-10",
        "icon-xs": "size-6",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
