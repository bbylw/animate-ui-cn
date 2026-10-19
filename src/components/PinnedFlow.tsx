import * as React from 'react';
import { MotionConfig, motion } from 'motion/react';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import { Accordion, AccordionItem, AccordionTrigger, AccordionPanel } from '@/components/ui/accordion';

const COMMANDS = [
  'bun add @animate-ui/react motion',
  'bunx @animate-ui/cli@latest animate all',
  '<AnimateUIProvider tempo={1.2}>',
];

const BARS = [
  { left: 'terminal · 项目根目录', right: 'zsh' },
  { left: 'diff · components/ui/dialog.tsx', right: 'diff' },
  { left: '组件 · Accordion', right: 'preview' },
];

const STEPS = [
  {
    title: '先装包',
    body: '装上 @animate-ui/react 与 motion，底座继续用你已经在用的那一套。',
    cmd: 'bun add @animate-ui/react motion',
  },
  {
    title: '再换 import',
    body: 'CLI 读取 components.json，只改 primitive 的来源，其余代码原样保留。',
    cmd: 'bunx @animate-ui/cli@latest animate all',
  },
  {
    title: '最后调节奏',
    body: '一个 tempo 乘到所有时长与弹簧上，整站快慢统一。',
    cmd: '<AnimateUIProvider tempo={1.2}>',
  },
];

export default function PinnedFlow() {
  const [active, setActive] = React.useState(0);
  const [copied, setCopied] = React.useState(false);
  const refs = React.useRef<(HTMLDivElement | null)[]>([]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMMANDS[active]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  React.useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            setActive(index);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section className="flow" aria-labelledby="flow-title">
        <div className="shell flow-grid">
          <div className="flow-left">
            <h2 id="flow-title">三步，接上</h2>
            {STEPS.map((step, index) => (
              <div
                key={step.title}
                data-index={index}
                ref={(el) => {
                  refs.current[index] = el;
                }}
                className={`flow-step ${active === index ? 'is-active' : ''}`}
              >
                <span className="flow-step-mark" aria-hidden="true" />
                <p className="flow-step-title">{step.title}</p>
                <p className="flow-step-body">{step.body}</p>
                <code className="flow-step-cmd">{step.cmd}</code>
              </div>
            ))}
          </div>

          <div className="flow-right">
            <div className="flow-stage" data-ui="">
              <div className="flow-stage-bar">
                <span>{BARS[active].left}</span>
                <span>{BARS[active].right}</span>
              </div>
              <motion.div
                key={active}
                className="flow-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                {active === 0 && (
                  <>
                  <pre className="flow-terminal">
                    <span className="dim"># 项目根目录</span>
                    {'\n$ bun add @animate-ui/react motion\n'}
                    <span className="ok">ok</span>
                    {' 2 packages installed\n'}
                    <span className="dim"># 只装包，没有复制任何组件</span>
                  </pre>
                  <div className="flow-meta">
                    <span>@animate-ui/react</span>
                    <span>motion 14</span>
                    <span>base-ui 1.9</span>
                  </div>
                  </>
                )}

                {active === 1 && (
                  <>
                  <pre className="flow-terminal">
                    <span className="dim">// components/ui/dialog.tsx</span>
                    {"\n"}
                    <span className="del">- import {'{ Dialog }'} from 'radix-ui';</span>
                    {'\n'}
                    <span className="add">
                      + import {'{ Dialog }'} from '@animate-ui/react/primitives/radix-ui';
                    </span>
                    {'\n'}
                    <span className="dim"># 其余代码一字未动</span>
                  </pre>
                  <div className="flow-meta">
                    <span>1 个文件</span>
                    <span>0 个组件被复制</span>
                  </div>
                  </>
                )}

                {active === 2 && (
                  <AnimateUIProvider tempo={1.4}>
                    <div className="frag-panel" data-ui="">
                      <div className="frag-head">
                        <span>
                          <strong>Accordion</strong> · tempo 1.4×
                        </span>
                        <span>慢一点，但关系不变</span>
                      </div>
                      <div className="frag-body">
                        <Accordion defaultValue={['a']}>
                          <AccordionItem value="a">
                            <AccordionTrigger>打开这一项</AccordionTrigger>
                            <AccordionPanel>
                              时长与弹簧都乘以 1.4，动效更从容，但曲线关系保持一致。
                            </AccordionPanel>
                          </AccordionItem>
                          <AccordionItem value="b">
                            <AccordionTrigger>再打开另一项</AccordionTrigger>
                            <AccordionPanel>收起中的面板会从当前位置平滑改道。</AccordionPanel>
                          </AccordionItem>
                        </Accordion>
                        <p className="frag-note">这是 provider 上的一个数，不是二十个组件的二十套时长。</p>
                      </div>
                    </div>
                  </AnimateUIProvider>
                )}
              </motion.div>
              <div className="flow-stage-foot">
                <span>第 {active + 1} 步的命令</span>
                <button type="button" onClick={copy} className="flow-copy press">
                  {copied ? '已复制' : '复制命令'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
