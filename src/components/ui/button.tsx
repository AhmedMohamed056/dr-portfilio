import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer relative overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-primary to-primary-light text-white shadow-[0_4px_20px_-4px] shadow-primary/40 hover:shadow-[0_8px_30px_-4px] hover:shadow-primary/50 hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "bg-white text-foreground border border-border/80 shadow-sm hover:border-primary/30 hover:text-primary hover:shadow-md hover:-translate-y-0.5 active:translate-y-0",
        ghost:
          "text-muted hover:text-primary hover:bg-primary/5",
        accent:
          "bg-gradient-to-r from-accent to-accent-light text-white shadow-[0_4px_20px_-4px] shadow-accent/40 hover:shadow-[0_8px_30px_-4px] hover:shadow-accent/50 hover:-translate-y-0.5 active:translate-y-0",
        outline:
          "border border-border text-foreground hover:border-primary hover:text-primary hover:bg-primary/5 hover:-translate-y-0.5 active:translate-y-0",
      },
      size: {
        default: "h-11 px-6 text-sm",
        sm: "h-9 px-5 text-xs",
        lg: "h-[52px] px-8 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
