import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-45 press select-none',
  {
    variants: {
      variant: {
        solid: 'bg-accent text-on-accent hover:bg-accent-deep',
        ink: 'bg-ink text-paper hover:bg-ink/85',
        outline: 'bg-transparent text-ink ring-1 ring-inset ring-ink/25 hover:bg-surface',
        light: 'bg-paper text-ink hover:bg-surface',
        quiet: 'bg-surface text-ink hover:bg-sunk',
      },
      size: {
        sm: 'h-9 px-3.5 text-[0.8125rem]',
        md: 'h-11 px-5 text-[0.9375rem]',
        lg: 'h-13 px-6 text-base',
      },
    },
    defaultVariants: {
      variant: 'solid',
      size: 'md',
    },
  },
);

type ButtonProps = React.ComponentProps<'button'> & VariantProps<typeof buttonVariants>;

function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
