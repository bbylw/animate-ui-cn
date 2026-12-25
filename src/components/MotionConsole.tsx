import * as React from 'react';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import { Accordion, AccordionItem, AccordionTrigger, AccordionPanel } from '@/components/ui/accordion';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsTab, TabsPanel } from '@/components/ui/tabs';

const MIN = 0.6;
const MAX = 1.8;

type RangeStyle = React.CSSProperties & { '--fill': string };
type PlayheadStyle = React.CSSProperties & { animationDuration: string };

export default function MotionConsole() {
  const [tempo, setTempo] = React.useState(1);
  const [reduced, setReduced] = React.useState(false);
  const fill = `${((tempo - MIN) / (MAX - MIN)) * 100}%`;

  return (
    <AnimateUIProvider tempo={tempo} reducedMotion={reduced ? 'always' : 'user'}>
      <div className={`console${reduced ? ' is-static' : ''}`} data-ui="">
        <div className="console-top">
          <span>Motion console / 001</span>
          <span className="console-live">Live · Base UI</span>
        </div>

        <div className="console-readout">
          <div>
            <span className="console-label">Tempo · 全局节奏</span>
            <strong className="console-number">
              {tempo.toFixed(2)}
              <small>×</small>
            </strong>
          </div>
          <p className="console-tempo-note">一个数，乘到每个时长与弹簧上。</p>
          <div className="console-range">
            <label className="sr-only" htmlFor="tempo-range">
              调整动效节奏
            </label>
            <input
              id="tempo-range"
              type="range"
              min={MIN}
              max={MAX}
              step={0.05}
              value={tempo}
              aria-valuetext={`${tempo.toFixed(2)} 倍速`}
              onChange={(event) => setTempo(Number(event.target.value))}
              style={{ '--fill': fill } as RangeStyle}
            />
          </div>
        </div>

        <div className="console-rail" aria-hidden="true">
          <div className="console-playhead" style={{ animationDuration: `${4.8 * tempo}s` } as PlayheadStyle} />
          <span>00 · 入场</span>
          <span>01 · 展开</span>
          <span>02 · 交棒</span>
          <span>03 · 退场</span>
        </div>

        <div className="console-stage">
          <div className="console-stage-head">
            <span>
              <strong>Accordion</strong> / Base UI primitive
            </span>
            <span>{reduced ? 'static' : 'playing'}</span>
          </div>

          <Accordion defaultValue={['import']}>
            <AccordionItem value="import">
              <AccordionTrigger>换掉 import，API 不动</AccordionTrigger>
              <AccordionPanel>
                部件、props、data 属性与键盘行为全部保持 Base UI 的写法，动效只是被放进了原语内部。
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem value="tempo">
              <AccordionTrigger>节奏由一个数控制</AccordionTrigger>
              <AccordionPanel>
                拖动上面的 tempo：展开、收起与高亮会一起变快或变慢，而不是各调各的。
              </AccordionPanel>
            </AccordionItem>
          </Accordion>

          <div className="console-controls">
            <div className="console-switch-row">
              <label className="console-switch-copy" htmlFor="reduce-motion">
                减少动效
                <small>{reduced ? 'ALWAYS' : 'FOLLOW SYSTEM'}</small>
              </label>
              <Switch
                id="reduce-motion"
                checked={reduced}
                onCheckedChange={setReduced}
                aria-label="切换减少动效"
              />
            </div>

            <Tabs defaultValue="api" className="console-tabs">
              <TabsList aria-label="组件信息">
                <TabsTab value="api">API</TabsTab>
                <TabsTab value="motion">MOTION</TabsTab>
                <TabsTab value="a11y">A11Y</TabsTab>
              </TabsList>
              <TabsPanel value="api">与 Base UI 完全一致，只多 transition 与 exitTransition。</TabsPanel>
              <TabsPanel value="motion">弹簧与短补间，退场快于入场，只动 transform 与 opacity。</TabsPanel>
              <TabsPanel value="a11y">键盘路径不做等待动画；减少动效时收起位移，保留状态变化。</TabsPanel>
            </Tabs>
          </div>
        </div>

        <div className="console-foot">
          <code>import {'{ Accordion }'} from '@animate-ui/react/primitives/base-ui'</code>
          <span>React 19 · Motion 15</span>
        </div>
      </div>
    </AnimateUIProvider>
  );
}
