import * as React from 'react';
import { Switch as SwitchPrimitive } from '@animate-ui/react/primitives/base-ui/switch';
import { cn } from '@/lib/utils';

function Switch({
  className,
  thumbClassName,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & { thumbClassName?: string }) {
  return (
    <SwitchPrimitive.Root data-ui="" className={cn('ui-switch', className)} {...props}>
      <SwitchPrimitive.Thumb className={cn('ui-switch-thumb', thumbClassName)} />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
