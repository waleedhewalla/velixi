import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Variants follow spec §7.2 (Primary orange, Secondary navy outline, Ghost teal, Portal purple, Destructive red).
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "btn-shine bg-brand-orange-dark text-ink shadow-[0_10px_30px_-10px_rgb(247_146_58_/_0.6)] hover:bg-brand-orange-deep",
        secondary: "border border-white/25 bg-white/[0.03] text-brand-navy hover:border-white/50 hover:bg-white/[0.08]",
        inverse: "border border-white/30 bg-white/[0.04] text-white hover:border-white/60 hover:bg-white/10",
        navy: "border border-white/10 bg-brand-navy text-white hover:bg-brand-navy-dark",
        teal: "bg-brand-teal-dark text-ink hover:bg-brand-orange-deep",
        ghost: "text-brand-teal-dark font-medium underline-offset-4 hover:underline px-0",
        portal: "bg-brand-purple text-white rounded-md font-medium hover:bg-brand-purple/90",
        destructive: "bg-brand-red text-white rounded-md font-medium hover:bg-brand-red/90",
        outline: "border border-input bg-background hover:bg-muted",
        // WhatsApp green darkened for 4.5:1 contrast with white text.
        whatsapp: "bg-[#0E7A40] text-white hover:bg-[#0B6535]",
      },
      size: {
        default: "h-12 px-6 text-base",
        sm: "h-9 px-4 text-sm",
        lg: "h-14 px-8 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
