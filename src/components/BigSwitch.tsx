import * as React from 'react';
import { Switch as SwitchPrimitive } from '@animate-ui/react/primitives/base-ui/switch';

export default function BigSwitch() {
  const [on, setOn] = React.useState(true);

  return (
    <section className={`field-switch ${on ? 'is-on' : 'is-off'}`} aria-labelledby="field-title">
      <div className="shell switch-grid">
        <div className="field-copy">
          <h2 id="field-title" className="field-title">
            开关一按，
            <br />
            <span>{on ? '原语就动' : '原语就停'}</span>
          </h2>
          <p className="field-desc">
            这是一枚真实的 Base UI Switch，动效由 Animate UI 接管。它切换的不只是这块色域，也是整页的动效层。
          </p>
        </div>

        <div className="switch-deck">
          <p className="switch-label">
            点击切换 · 状态 <strong>{on ? '开' : '关'}</strong>
          </p>
          <div className="giant-control">
            <SwitchPrimitive.Root
              checked={on}
              onCheckedChange={setOn}
              className="giant-switch"
              data-ui=""
              aria-label="切换动效层"
            >
              <span className="giant-state" aria-hidden="true">{on ? 'ON' : 'OFF'}</span>
              <SwitchPrimitive.Thumb className="giant-thumb" />
            </SwitchPrimitive.Root>
          </div>
          <div className="switch-readout">
            <span>Base UI Switch</span>
            <span>Motion 14</span>
            <span>tempo 1×</span>
          </div>
        </div>
      </div>
    </section>
  );
}
