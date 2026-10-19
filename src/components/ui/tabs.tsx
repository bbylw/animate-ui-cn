import * as React from 'react';
import { Tabs as TabsPrimitive } from '@animate-ui/react/primitives/base-ui/tabs';
import { cn } from '@/lib/utils';

function Tabs(props: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-ui="" {...props} />;
}

function TabsList({ className, children, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn(
        'relative inline-flex items-center gap-1 bg-surface p-1 text-[0.8125rem]',
        className,
      )}
      {...props}
    >
      <TabsPrimitive.Indicator
        className="absolute bg-paper"
        style={{
          left: 'var(--active-tab-left)',
          width: 'var(--active-tab-width)',
          top: 'var(--active-tab-top)',
          height: 'var(--active-tab-height)',
        }}
      />
      {children}
    </TabsPrimitive.List>
  );
}

function TabsTab({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Tab>) {
  return (
    <TabsPrimitive.Tab
      className={cn(
        'relative z-10 h-8 cursor-pointer px-3 text-muted transition-colors duration-200 hover:text-ink data-[active]:text-ink',
        className,
      )}
      {...props}
    />
  );
}

function TabsPanel({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Panel>) {
  return <TabsPrimitive.Panel className={cn('pt-4', className)} {...props} />;
}

export { Tabs, TabsList, TabsTab, TabsPanel };
