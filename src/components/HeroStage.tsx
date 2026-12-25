import * as React from 'react';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import {
  Bell,
  Clapperboard,
  Command,
  Heart,
  Search,
  Settings2,
  Sparkles,
  Send,
  Home,
  Layers,
  TerminalSquare,
  HelpCircle,
} from 'lucide-react';
import {
  BottomNavigation,
  BottomNavigationHighlight,
  BottomNavigationHighlightItem,
  BottomNavigationItem,
  BottomNavigationLabel,
} from '@animate-ui/react/primitives/bottom-navigation';
import { Accordion, AccordionItem, AccordionTrigger, AccordionPanel } from '@/components/ui/accordion';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsTab, TabsPanel } from '@/components/ui/tabs';

type TiltStyle = React.CSSProperties & { '--tilt-x': string; '--tilt-y': string };

const bars = [34, 52, 41, 68, 58, 82, 74, 96];
const icons = [Bell, Heart, Settings2, Send, Sparkles, Clapperboard, Command, Search];

const navItems = [
  { value: 'home', href: '#top', label: '首页', icon: Home },
  { value: 'primitives', href: '#primitives', label: '原语', icon: Layers },
  { value: 'install', href: '#install', label: '安装', icon: TerminalSquare },
  { value: 'faq', href: '#faq', label: '问答', icon: HelpCircle },
];

export default function HeroStage() {
  const [airplane, setAirplane] = React.useState(true);
  const [wifi, setWifi] = React.useState(false);
  const [pulse, setPulse] = React.useState(0);
  const [activeIcon, setActiveIcon] = React.useState(4);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });
  const stageRef = React.useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = stageRef.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    setTilt({
      x: (event.clientX - box.left) / box.width - 0.5,
      y: (event.clientY - box.top) / box.height - 0.5,
    });
  };

  return (
    <AnimateUIProvider reducedMotion="user">
      <div
        className="hero-stage"
        data-ui=""
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        style={
          {
            '--tilt-x': `${tilt.y * -5}deg`,
            '--tilt-y': `${tilt.x * 7}deg`,
          } as TiltStyle
        }
      >
        <div className="stage-halo" aria-hidden="true" />
        <div className="stage-grid" aria-hidden="true" />

        <svg className="stage-logo" viewBox="0 0 840.21 783.54" aria-hidden="true">
          <path d="M612.79 783.54H227.43c-41.6 0-82.15-11.19-117.26-32.37-32.96-19.88-60.58-48.18-79.88-81.85C10.99 635.66.52 597.52.02 559.03c-.54-41 10.29-81.64 31.32-117.54l192.67-329.07c20.81-35.55 50.62-64.69 86.19-84.28C343.64 9.73 381.64 0 420.11 0s76.47 9.73 109.9 28.14c35.57 19.59 65.38 48.73 86.19 84.28l192.68 329.07c21.02 35.9 31.85 76.55 31.31 117.54-.5 38.49-10.97 76.62-30.27 110.29s-46.92 61.97-79.88 81.85c-35.11 21.18-75.65 32.37-117.26 32.37ZM396.6 213.47 203.92 542.54c-6.59 11.26-3.71 21.06-.13 27.31s10.59 13.69 23.63 13.69h385.36c13.04 0 20.05-7.45 23.63-13.69 3.58-6.25 6.46-16.05-.12-27.31L443.61 213.47c-6.52-11.14-16.38-13.47-23.5-13.47s-16.98 2.34-23.5 13.47Z" />
        </svg>

        <div className="stage-orbit">
          <article className="stage-card stage-card--tabs">
            <div className="stage-card-head">
              <span>01 / Tabs</span>
              <span>Base UI</span>
            </div>
            <Tabs defaultValue="overview" className="stage-tabs">
              <TabsList aria-label="数据视图">
                <TabsTab value="overview">总览</TabsTab>
                <TabsTab value="analytics">分析</TabsTab>
                <TabsTab value="reports">报告</TabsTab>
              </TabsList>
              <TabsPanel value="overview">
                <div className="stage-kpi">
                  <span>本周安装</span>
                  <strong>24,860</strong>
                  <em>+18.4%</em>
                </div>
                <div className="stage-bars" aria-hidden="true">
                  {bars.map((height, index) => (
                    <i key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </TabsPanel>
              <TabsPanel value="analytics">
                <div className="stage-kpi">
                  <span>活跃原语</span>
                  <strong>128</strong>
                  <em>4 套底座</em>
                </div>
                <div className="stage-bars stage-bars--alt" aria-hidden="true">
                  {[72, 48, 86, 56, 94, 68, 78, 60].map((height, index) => (
                    <i key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </TabsPanel>
              <TabsPanel value="reports">
                <div className="stage-kpi">
                  <span>动画图标</span>
                  <strong>773</strong>
                  <em>Lucide + Huge</em>
                </div>
                <div className="stage-bars stage-bars--icons" aria-hidden="true">
                  {[44, 64, 36, 78, 58, 92, 48, 82].map((height, index) => (
                    <i key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </TabsPanel>
            </Tabs>
          </article>

          <article className="stage-card stage-card--switch">
            <div className="stage-card-head">
              <span>02 / Switch</span>
              <span>Spring</span>
            </div>
            <div className="stage-switch-row">
              <span>飞行模式</span>
              <Switch checked={airplane} onCheckedChange={setAirplane} aria-label="飞行模式" />
            </div>
            <div className="stage-switch-row">
              <span>Wi-Fi</span>
              <Switch checked={wifi} onCheckedChange={setWifi} aria-label="Wi-Fi" />
            </div>
            <p className="stage-card-note">
              <i aria-hidden="true" />
              {airplane || wifi ? '2 个状态正在响应' : '全部关闭'}
            </p>
          </article>

          <article className="stage-card stage-card--accordion">
            <div className="stage-card-head">
              <span>03 / Accordion</span>
              <span>Motion</span>
            </div>
            <Accordion defaultValue={['spring']} className="stage-accordion">
              <AccordionItem value="spring">
                <AccordionTrigger>它有弹簧感吗？</AccordionTrigger>
                <AccordionPanel>展开、收起与高度变化共享同一条 spring，不靠固定时长拼接。</AccordionPanel>
              </AccordionItem>
              <AccordionItem value="style">
                <AccordionTrigger>会改我的样式吗？</AccordionTrigger>
                <AccordionPanel>只换底层 import。类名、结构与原有的样式仍然留在你的组件里。</AccordionPanel>
              </AccordionItem>
              <AccordionItem value="reduced">
                <AccordionTrigger>减少动效呢？</AccordionTrigger>
                <AccordionPanel>跟随系统设置，收起位移与循环，保留清晰的状态反馈。</AccordionPanel>
              </AccordionItem>
            </Accordion>
          </article>

          <article className="stage-card stage-card--icons">
            <div className="stage-card-head">
              <span>04 / Icons</span>
              <span>773</span>
            </div>
            <div className="stage-icon-grid" key={pulse}>
              {icons.map((Icon, index) => (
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
            <p className="stage-card-note">点击图标 · 每一个都能独立运动</p>
          </article>
        </div>

        <div className="stage-dock">
          <BottomNavigation
            defaultValue="home"
            scrollBehavior="none"
            aria-label="首页快捷导航"
            className="stage-dock-nav"
          >
            <BottomNavigationHighlight className="stage-dock-highlight">
              <ul className="stage-dock-list">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.value}>
                      <BottomNavigationHighlightItem value={item.value} activeClassName="is-active">
                        <BottomNavigationItem value={item.value} href={item.href} className="stage-dock-item">
                          <Icon aria-hidden="true" />
                          <BottomNavigationLabel className="stage-dock-label">{item.label}</BottomNavigationLabel>
                        </BottomNavigationItem>
                      </BottomNavigationHighlightItem>
                    </li>
                  );
                })}
              </ul>
            </BottomNavigationHighlight>
          </BottomNavigation>
        </div>

        <span className="stage-caption">
          <span className="live-dot" aria-hidden="true" />
          live / no screenshots
        </span>
      </div>
    </AnimateUIProvider>
  );
}