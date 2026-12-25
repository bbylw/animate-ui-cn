import * as React from 'react';
import { MotionConfig, motion } from 'motion/react';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import { Accordion, AccordionItem, AccordionTrigger, AccordionPanel } from '@/components/ui/accordion';

const STEPS = [
  {
    id: 'install',
    num: '01',
    title: '先装包',
    hint: 'PACKAGES',
    body: '装上 @animate-ui/react 与 motion。底座仍然用你已经在用的那一套，不需要搬家。',
    command: 'bun add @animate-ui/react motion',
    bar: ['terminal · 项目根目录', 'zsh'],
  },
  {
    id: 'swap',
    num: '02',
    title: '换 import',
    hint: 'CLI',
    body: 'CLI 读取 components.json，只替换 primitive 的来源，并清掉 Motion 已经接管的 CSS 动画。',
    command: 'bunx @animate-ui/cli@latest animate all',
    bar: ['diff · components/ui/dialog.tsx', 'diff'],
  },
  {
    id: 'pace',
    num: '03',
    title: '调节奏',
    hint: 'PROVIDER',
    body: '一个 tempo 乘到所有时长与弹簧上。整站快慢一致，也能随时从一处改回来。',
    command: '<AnimateUIProvider tempo={1.2}>',
    bar: ['preview · Accordion', 'live'],
  },
];

export default function InstallSequence() {
  const [active, setActive] = React.useState(0);
  const [copied, setCopied] = React.useState(false);
  const step = STEPS[active];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(step.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="sequence-grid">
        <div className="sequence-head">
          <div className="step-list" role="group" aria-label="接入步骤">
            {STEPS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`step-button${active === index ? ' is-active' : ''}`}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <span className="step-num">{item.num}</span>
                <span className="step-name">{item.title}</span>
                <span className="step-hint">{item.hint}</span>
              </button>
            ))}
          </div>
          <p>{step.body}</p>
        </div>

        <div className="sequence-stage">
          <div className="stage-bar">
            <strong>{step.bar[0]}</strong>
            <span>{step.bar[1]}</span>
          </div>

          <div className="stage-body">
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {active === 0 && (
                <>
                  <pre className="terminal">
                    <span className="dim"># 项目根目录</span>
                    {'\n$ bun add @animate-ui/react motion\n'}
                    <span className="ok">ok</span>
                    {'  2 packages installed\n'}
                    <span className="dim"># 没有复制任何组件</span>
                  </pre>
                  <div className="stage-meta">
                    <span>@animate-ui/react 2.5.2</span>
                    <span>motion 15</span>
                    <span>React 19</span>
                  </div>
                </>
              )}

              {active === 1 && (
                <>
                  <pre className="terminal">
                    <span className="dim">// components/ui/dialog.tsx</span>
                    {'\n'}
                    <span className="del">- import {'{ Dialog }'} from 'radix-ui';</span>
                    {'\n'}
                    <span className="add">
                      + import {'{ Dialog }'} from '@animate-ui/react/primitives/radix-ui';
                    </span>
                    {'\n'}
                    <span className="dim"># 其余代码原样保留</span>
                  </pre>
                  <div className="stage-meta">
                    <span>1 个 import</span>
                    <span>0 个组件被复制</span>
                    <span>支持 Radix / Base UI / React Aria</span>
                  </div>
                </>
              )}

              {active === 2 && (
                <AnimateUIProvider tempo={1.4}>
                  <div className="sequence-demo-head">
                    <span>
                      <strong>Accordion</strong> · tempo 1.4×
                    </span>
                    <span>慢一点，关系不变</span>
                  </div>
                  <Accordion defaultValue={['a']}>
                    <AccordionItem value="a">
                      <AccordionTrigger>打开这一项</AccordionTrigger>
                      <AccordionPanel>
                        时长与弹簧都乘以 1.4，动效更从容，但曲线关系保持一致。键盘操作依旧不等待动画。
                      </AccordionPanel>
                    </AccordionItem>
                    <AccordionItem value="b">
                      <AccordionTrigger>再打开另一项</AccordionTrigger>
                      <AccordionPanel>收起中的面板会从当前位置平滑改道，而不是先归零再重来。</AccordionPanel>
                    </AccordionItem>
                  </Accordion>
                  <div className="stage-meta">
                    <span>tempo 1.4</span>
                    <span>checkAnimation draw</span>
                    <span>reducedMotion user</span>
                  </div>
                </AnimateUIProvider>
              )}
            </motion.div>
          </div>

          <div className="stage-foot">
            <span>第 {active + 1} 步的命令</span>
            <button type="button" className="copy-small press" onClick={copy}>
              {copied ? '已复制' : '复制命令'}
            </button>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
