import * as React from "react"
import { cn } from "cn"

export interface InputProps extends React.ComponentProps<"input"> {
  icon?: React.ReactNode;
}

function Input({ className, type, icon, ...props }: InputProps) {
  if (icon) {
    return (
      <div className="relative flex items-center w-full">
        <div className="absolute left-3.5 flex items-center pointer-events-none text-[#55666B]">
          {icon}
        </div>
        <input
          type={type}
          data-slot="input"
          className={cn(
            "h-10 w-full min-w-0 rounded-lg border border-[#DCE4E2] bg-white pl-10 pr-3.5 py-1 text-sm text-[#162226] placeholder:text-[#55666B] transition-colors outline-none focus-visible:border-[#0D5C63] focus-visible:ring-2 focus-visible:ring-[#0D5C63]/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#F7F8F5] disabled:opacity-50",
            className
          )}
          {...props}
        />
      </div>
    );
  }

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-lg border border-[#DCE4E2] bg-white px-3.5 py-1 text-sm text-[#162226] placeholder:text-[#55666B] transition-colors outline-none focus-visible:border-[#0D5C63] focus-visible:ring-2 focus-visible:ring-[#0D5C63]/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#F7F8F5] disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
