import * as React from 'react';
import { Switch as SwitchPrimitive } from '@animate-ui/react/primitives/base-ui/switch';
import { cn } from '@/lib/utils';

function Switch({
  className,
  thumbClassName,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & { thumbClassName?: string }) {
  return (
    <SwitchPrimitive.Root
      data-ui=""
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center bg-sunk p-1 transition-colors duration-300 data-[checked]:bg-accent',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'pointer-events-none block size-4 bg-paper data-[checked]:translate-x-5',
          thumbClassName,
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
