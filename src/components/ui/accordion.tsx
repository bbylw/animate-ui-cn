import * as React from 'react';
import { Accordion as AccordionPrimitive } from '@animate-ui/react/primitives/base-ui/accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

function Accordion(props: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-ui="" {...props} />;
}

const itemLine = 'border-b border-[#2c2c2c] last:border-0'; // fs-ignore

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn(itemLine, className)} {...props} />;
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="m-0">
      <AccordionPrimitive.Trigger
        className={cn(
          'group flex w-full items-center justify-between gap-4 py-3 text-left text-[0.8125rem] font-medium text-[#f2f2ec] transition-colors duration-200 hover:text-[#dafa9c] data-[panel-open]:text-[#dafa9c]',
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 shrink-0 text-[#8f8f88] transition-transform duration-300 ease-out group-data-[panel-open]:rotate-180"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionPanel({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Panel>) {
  return (
    <AccordionPrimitive.Panel className={cn('overflow-hidden', className)} {...props}>
      <div className="pb-3 pr-6 text-[0.8125rem] leading-relaxed text-[#a6a69f]">{children}</div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionPanel };
