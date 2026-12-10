import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-md border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap transition-all",
  {
    variants: {
      variant: {
        default: "bg-[#E4F3EF] text-[#0D5C63] border-[#CBE4DD]",
        primary: "bg-[#E4F3EF] text-[#0D5C63] border-[#CBE4DD]",
        secondary: "bg-[#F7F8F5] text-[#1F7A63] border-[#DCE4E2]",
        destructive: "bg-[#FDF2F2] text-[#C84B4B] border-[#f4d4d4]",
        error: "bg-[#FDF2F2] text-[#C84B4B] border-[#f4d4d4]",
        success: "bg-[#E4F3EF] text-[#1F7A63] border-[#CBE4DD]",
        warning: "bg-[#FEF8ED] text-[#C98A2C] border-[#fbe5c3]",
        neutral: "bg-[#F7F8F5] text-[#55666B] border-[#DCE4E2]",
        outline: "border-[#DCE4E2] text-[#162226]",
        ghost: "hover:bg-[#E4F3EF] text-[#55666B]",
        link: "text-[#0D5C63] underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
