import * as React from 'react';
import {
  Bell,
  Clapperboard,
  Command,
  Heart,
  Search,
  Settings2,
  Sparkles,
  Send,
} from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionPanel } from '@/components/ui/accordion';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsTab, TabsPanel } from '@/components/ui/tabs';
import CarouselDemo from '@/components/CarouselDemo';

const iconSet = [Bell, Heart, Settings2, Send, Sparkles, Clapperboard, Command, Search];
const bars = [38, 56, 44, 72, 62, 88, 70, 94];

export default function PrimitiveWall() {
  const [motion, setMotion] = React.useState(true);
  const [reduced, setReduced] = React.useState(false);
  const [icons, setIcons] = React.useState(true);
  const [pulse, setPulse] = React.useState(0);
  const [activeIcon, setActiveIcon] = React.useState(4);

  return (
    <div className="primitive-wall" data-ui="">
      <article className="wall-card wall-card--tabs">
        <div className="wall-card-head">
          <span className="wall-index">01</span>
          <span className="wall-name">Tabs</span>
          <span className="wall-lib">Base UI / spring indicator</span>
        </div>
        <Tabs defaultValue="overview" className="wall-tabs">
          <TabsList aria-label="项目概览">
            <TabsTab value="overview">概览</TabsTab>
            <TabsTab value="analytics">分析</TabsTab>
            <TabsTab value="reports">报告</TabsTab>
          </TabsList>
          <TabsPanel value="overview">
            <div className="wall-tab-grid">
              <div className="wall-stat">
                <span>本周安装</span>
                <strong>24,860</strong>
                <em>+18.4%</em>
              </div>
              <div className="wall-chart" aria-hidden="true">
                {bars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
              </div>
            </div>
            <p className="wall-tab-note">指示条跟着 active tab 走，内容面板由同一条 spring 交接。</p>
          </TabsPanel>
          <TabsPanel value="analytics">
            <div className="wall-tab-grid">
              <div className="wall-stat">
                <span>活跃原语</span>
                <strong>128</strong>
                <em>4 套底座</em>
              </div>
              <div className="wall-chart wall-chart--alt" aria-hidden="true">
                {[62, 44, 78, 52, 90, 66, 84, 58].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
              </div>
            </div>
            <p className="wall-tab-note">Radix UI、Base UI、React Aria 与自有原语，共用一套节奏。</p>
          </TabsPanel>
          <TabsPanel value="reports">
            <div className="wall-tab-grid">
              <div className="wall-stat">
                <span>动画图标</span>
                <strong>773</strong>
                <em>Lucide + Huge</em>
              </div>
              <div className="wall-chart wall-chart--icons" aria-hidden="true">
                {[42, 70, 36, 82, 58, 94, 48, 74].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
              </div>
            </div>
            <p className="wall-tab-note">每个图标都有 hover、tap 与进入/退出状态，不是一张静态 SVG。</p>
          </TabsPanel>
        </Tabs>
        <div className="wall-bases" aria-label="支持的底座">
          <span>RADIX</span>
          <span>BASE UI</span>
          <span>REACT ARIA</span>
          <span>OWN</span>
        </div>
        <span className="wall-hint">点击切换</span>
      </article>

      <article className="wall-card wall-card--switch">
        <div className="wall-card-head">
          <span className="wall-index">02</span>
          <span className="wall-name">Switch</span>
          <span className="wall-lib">Base UI</span>
        </div>
        <div className="wall-switch-list">
          <div className="wall-switch-row">
            <span>
              动效
              <small>Motion 15</small>
            </span>
            <Switch checked={motion} onCheckedChange={setMotion} aria-label="切换动效" />
          </div>
          <div className="wall-switch-row">
            <span>
              减少动效
              <small>Follow system</small>
            </span>
            <Switch checked={reduced} onCheckedChange={setReduced} aria-label="切换减少动效" />
          </div>
          <div className="wall-switch-row">
            <span>
              动画图标
              <small>773 icons</small>
            </span>
            <Switch checked={icons} onCheckedChange={setIcons} aria-label="切换动画图标" />
          </div>
        </div>
        <div className="wall-spring" aria-hidden="true">
          <svg viewBox="0 0 260 96" preserveAspectRatio="none">
            <path className="wall-spring-axis" d="M0 82H260" />
            <path className="wall-spring-curve" d="M0 82C46 82 38 12 96 12c54 0 54 66 102 66 26 0 38-14 62-20" />
            <circle cx="260" cy="58" r="4" />
          </svg>
          <div className="wall-spring-meta">
            <span>0</span>
            <span>stiffness 320</span>
            <span>settle 180ms</span>
          </div>
        </div>
        <p className="wall-switch-note">
          <span className={motion && !reduced ? 'is-live' : undefined} aria-hidden="true" />
          {motion && !reduced ? 'spring / 180ms' : reduced ? 'reduced / static' : 'motion off'}
        </p>
      </article>

      <article className="wall-card wall-card--accordion">
        <div className="wall-card-head">
          <span className="wall-index">03</span>
          <span className="wall-name">Accordion</span>
          <span className="wall-lib">Base UI / height spring</span>
        </div>
        <Accordion defaultValue={['one']} className="wall-accordion">
          <AccordionItem value="one">
            <AccordionTrigger>换 import 之后，我的组件会变吗？</AccordionTrigger>
            <AccordionPanel>不会。组件结构、类名、props 与 data 属性都留在原处；动效只发生在底下的原语里。</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="two">
            <AccordionTrigger>展开的高度是写死的吗？</AccordionTrigger>
            <AccordionPanel>不是。面板先测量真实高度，再用 spring 过渡；内容变化后也会重新测量。</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="three">
            <AccordionTrigger>键盘操作会等待动画吗？</AccordionTrigger>
            <AccordionPanel>不会。焦点与状态立即切换，动画只负责视觉上的连续性。</AccordionPanel>
          </AccordionItem>
        </Accordion>
        <div className="wall-code" aria-label="弹簧参数示例">
          <span>transition</span>
          <code>{`{ type: 'spring', stiffness: 320, damping: 30 }`}</code>
        </div>
        <span className="wall-hint">真实高度测量 · 键盘可达</span>
      </article>

      <article className="wall-card wall-card--icons">
        <div className="wall-card-head">
          <span className="wall-index">04</span>
          <span className="wall-name">Icons</span>
          <span className="wall-lib">773</span>
        </div>
        <div className="wall-icon-grid" key={pulse}>
          {iconSet.map((Icon, index) => (
            <button
              type="button"
              key={index}
              className={index === activeIcon ? 'is-active' : undefined}
              aria-label={`动画图标 ${index + 1}`}
              onClick={() => {
                setActiveIcon(index);
                setPulse((value) => value + 1);
              }}
            >
              <Icon aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="wall-icon-note">hover / tap / enter / exit</p>
      </article>

      <article className="wall-card wall-card--carousel">
        <div className="wall-card-head">
          <span className="wall-index">05</span>
          <span className="wall-name">Carousel</span>
          <span className="wall-lib">Embla / scale + dots</span>
        </div>
        <CarouselDemo />
      </article>
    </div>
  );
}