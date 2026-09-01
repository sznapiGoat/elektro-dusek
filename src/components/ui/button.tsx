import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,border-color,transform] duration-200 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-brick text-cream hover:bg-brick-dark',
        outline:
          'border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-cream',
        ghost: 'text-ink hover:bg-ink/[0.06]',
        quiet:
          'border border-cream/30 bg-transparent text-cream hover:bg-cream hover:text-ink',
      },
      size: {
        sm: 'h-9 rounded-sm px-3.5 text-sm',
        md: 'h-11 rounded-sm px-5 text-[0.95rem]',
        lg: 'h-13 rounded-sm px-7 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
