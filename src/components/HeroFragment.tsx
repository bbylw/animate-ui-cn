import * as React from 'react';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import { Accordion, AccordionItem, AccordionTrigger, AccordionPanel } from '@/components/ui/accordion';

const TEMPOS = [0.8, 1, 1.4];

export default function HeroFragment() {
  const [tempo, setTempo] = React.useState(1);

  return (
    <AnimateUIProvider tempo={tempo}>
      <div className="frag-panel" data-ui="">
        <div className="frag-head">
          <span>
            <strong>Accordion</strong> · Base UI 原语
          </span>
          <span>真实组件</span>
        </div>
        <div className="frag-body">
          <div className="frag-tempo" role="group" aria-label="调整 tempo">
            {TEMPOS.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={tempo === value}
                onClick={() => setTempo(value)}
              >
                {value}×
              </button>
            ))}
          </div>

          <Accordion defaultValue={['api']}>
            <AccordionItem value="api">
              <AccordionTrigger>换掉 import，API 不动</AccordionTrigger>
              <AccordionPanel>
                部件、props、data 属性全部保持 Base UI 的写法，只有动效换了实现。
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem value="cli">
              <AccordionTrigger>一条命令处理全部组件</AccordionTrigger>
              <AccordionPanel>
                CLI 通过 components.json 找到已安装的 shadcn/ui 组件，逐个替换底座。
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem value="tempo">
              <AccordionTrigger>节奏由一个数控制</AccordionTrigger>
              <AccordionPanel>
                上面的 0.8× / 1× / 1.4× 是真实的 provider tempo，这个面板就是证据。
              </AccordionPanel>
            </AccordionItem>
          </Accordion>

          <p className="frag-note">当前 tempo {tempo}× · 展开任意一项，动效按这个节奏播放</p>
        </div>
        <div className="frag-foot">
          <code>import {'{ Accordion }'} from '@animate-ui/react/primitives/base-ui'</code>
        </div>
      </div>
    </AnimateUIProvider>
  );
}
