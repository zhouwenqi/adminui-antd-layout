---
title: 全局钩子
author: zhouwenqi
description: 全局钩子指的是在 <AntdLayout> 使用的由 antd-layout 提供的钩子，适用于全局布局和容器的全局方法和状态。
category: 开发指南
---

# 全局钩子
全局钩子指的是在 `<AntdLayout>` 使用的由 `antd-layout` 提供的钩子，适用于全局 `布局` 和 `容器` 的全局方法和状态。获取方法：
```tsx [src/pages/welcome.tsx]
import { useConfigAction, useConfigState } from '@adminui-dev/antd-layout';

export default function(){    
    const { layoutConfig } = useConfigState() // [!code highlight] 只读
    const { setLayoutConfig } = useConfigAction() // [!code highlight] 写入

    return(
        <div>
            <p>primaryColor: {layoutConfig.primaryColor}</p>
            <p>layoutType: {layoutConfig.layoutType}</p>
            <p>
                <button onClick={()=>{setLayoutConfig({...layoutConfig,layoutType:'headMenu'})}}>Update</button>
            </p>
        </div>
    )
}
```
## useConfigAction
获取修改布局配置相关方法的钩子，示例：
```tsx
import { useConfigAction } from '@adminui-dev/antd-layout';
export default function() { 
    const { setLayoutConfig, setLocale } = useConfigAction(); // [!code highlight]
    return(
        <div>
            <button onClick={()=>{setLayoutConfig({...layoutConfig,primaryColor:'#ff6600'})}}>Config</button>
            <button onClick={()=>{setLocale('en-US')}}>Locale</button>
        </div>
    )
}
```
** 返回参数 **
- setLayoutConfig [`(config:LayoutConfig)=>void`](./layout-config#layoutconfig) - 设置布局配置参数
- setLocale `(locale:string)=>void` - 设置国际化语言

## useConfigState
获取布局配置、皮肤和语言等数据的钩子，示例：
```tsx
import { useConfigState } from '@adminui-dev/antd-layout';
export default function() { 
    const { layoutConfig,locale } = useConfigState(); // [!code highlight]
    return(
        <div>
            <div>layoutType:{ layoutConfig.layoutType }</div>
            <div>theme:{ layoutConfig.theme }</div>
            <div>locale:{ locale }</div>
        </div>
    )
}
```
** 返回参数 **
- layoutConfig [`LayoutConfig`](./layout-config#layoutconfig) - 布局配置参数
- locale `string` - 当前国际化语言
- originalConfig [`LayoutConfig`](./layout-config#layoutconfig) - 原始布局配置参数
- themeSkin [`ThemeSkin`](./theme-skin#themeskin) - 当前皮肤信息
- themeSkinMap `Record<SkinType,ThemeSkin[]>` - 所有皮肤信息
- languages [`Language[]`](./locales#language) - 当前已装载的语言列表
- menuDataMap `Record<string,MenuData[]>` - 所有皮肤信息

## useContainerOutlet
容器内容相关的钩子，示例：
```tsx
import { useContainerOutlet } from '@adminui-dev/antd-layout';
export default function() { 
    const { ltitle, footer } = useContainerOutlet(); // [!code highlight]
    return(
        <div>
            <h2>{ title }</h2>
            { footer }
        </div>
    )
}
```
** 返回参数 **
- title `string`- 标题
- breadcrumbData `any[]` - 面包屑数据
- footer `ReactNode`- 容器页面内容
- toolbar `ReactNode` - 容器工具栏内容

## useMainCollapsed
获取侧滑菜单折叠状态的钩子，返回一个 `bool` 值，示例：
```tsx
import { useMainCollapsed } from '@adminui-dev/antd-layout';
export default function() { 
    const collapsed = useMainCollapsed(); // [!code highlight]
    return(
        <div>
            { collapsed ? <label>submit</label> : <button>Submit</button> }
        </div>
    )
}
```

## useBrandPopover
品牌popover钩子，示例：
```tsx
import { useBrandPopover } from '@adminui-dev/antd-layout';
export default function() { 
    const { close } = useBrandPopover(); // [!code highlight]   
    return(
        <div>
            <button onClick={()=>{ close() }}>Close</button>
        </div>
    )
}
```
** 返回参数 **
- close `()=>void`- 关闭品牌popover

## useAvatarPopover
用户popover钩子，示例：
```tsx
import { useAvatarPopover } from '@adminui-dev/antd-layout';
export default function() { 
    const { close } = useAvatarPopover();  // [!code highlight]  
    return(
        <div>
            <button onClick={()=>{ close() }}>Close</button>
        </div>
    )
}
```
** 返回参数 **
- close `()=>void`- 关闭用户popover

> 除了 `useConfigAction` 和 `useConfigState` 之外，其它钩子都需要在使用 `<Container />` [容器组件](../container)下才有效。
