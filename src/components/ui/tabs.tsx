import * as React from 'react';
import { Tabs as TabsPrimitive } from '@animate-ui/react/primitives/base-ui/tabs';
import { cn } from '@/lib/utils';

function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-ui="" {...props} className={cn('ui-tabs', className)} />;
}

function TabsList({ className, children, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List className={cn('ui-tabs-list', className)} {...props}>
      <TabsPrimitive.Indicator
        className="ui-tabs-indicator"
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
  return <TabsPrimitive.Tab className={cn('ui-tabs-tab', className)} {...props} />;
}

function TabsPanel({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Panel>) {
  return <TabsPrimitive.Panel className={cn('ui-tabs-panel', className)} {...props} />;
}

export { Tabs, TabsList, TabsTab, TabsPanel };
