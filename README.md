<div align="center">
  <h1 style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border-width: 0">Animate UI</h1>
  <p align="center">
    基于 Motion 构建、可即插即用的动画原语，支持 Radix UI、Base UI 与 React Aria。只需替换 import，你的 shadcn/ui 组件保持不变。
</p>

<a href="https://github.com/imskyleen/animate-ui/stargazers"><img alt="GitHub 仓库星标" src="https://img.shields.io/endpoint?url=https%3A%2F%2Fanimate-ui.com%2Fapi%2Fgithub-stars&style=for-the-badge"></a>
<a href="https://twitter.com/animate_ui"><img alt="Twitter 关注" src="https://img.shields.io/twitter/follow/animate_ui?style=for-the-badge&logo=x"></a>
<a href="https://github.com/imskyleen/animate-ui/blob/main/LICENSE.md"><img alt="许可证" src="https://img.shields.io/badge/License-MIT%20%2B%20Commons%20Clause-yellow.svg?style=for-the-badge"></a>

</div>

![Animate UI](https://github.com/imskyleen/animate-ui/raw/main/apps/v2/public/og-image.png)

## 快速开始

一条命令即可为所有已安装的 shadcn/ui 组件添加动画：

```bash
npx @animate-ui/cli@latest animate all
```

或者自己替换原语的 import：

```tsx
// 改动前
import { Accordion as AccordionPrimitive } from 'radix-ui';
// 改动后
import { Accordion as AccordionPrimitive } from '@animate-ui/react/primitives/radix-ui';
```

## 文档

访问 [animate-ui.com](https://animate-ui.com/docs) 查看文档。

## 参与贡献

访问我们的 [贡献指南](https://github.com/imskyleen/animate-ui/blob/main/CONTRIBUTING.md) 了解如何参与贡献。

## 行为准则

本项目遵循行为准则，致力于营造友好包容的社区氛围。
参与贡献前请先阅读 [CODE_OF_CONDUCT.md](https://github.com/imskyleen/animate-ui/blob/main/CODE_OF_CONDUCT.md)。

## 许可证

基于 [附加 Commons Clause 的 MIT 许可证](https://github.com/imskyleen/animate-ui/blob/main/LICENSE.md)：你可以将其用于任何应用、网站或产品中，无论是否商用，但不得出售或重新分发组件本身。

<br />
<br />
<a href="https://vercel.com/oss">
  <img alt="Vercel OSS 计划" src="https://vercel.com/oss/program-badge.svg" />
</a>
