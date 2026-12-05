---
title: 其它内置组件
author: zhouwenqi
description: 实际项目中可能需要用到 `@adminui-dev/antd-layout` 的一些内置组件，非必要但可能会很有用。
category: 开发指南
---

# 其它内置组件
实际项目中可能需要用到的一些内置组件，非必要但可能会很有用，统一可以由 `@adminui-dev/antd-layout` 导入。例如：
```tsx
import { LazyImage } from "@adminui-dev/antd-layout"
```

## LazyImage
懒加载组件图片，没有占位，图片加载完成会有一个渐显动画，继承 `img` 的 `React.ImgHTMLAttributes<HTMLImageElement>` 属性，用法：
```tsx
import { LazyImage } from "@adminui-dev/antd-layout"

const imgStyles:React.CSSProperties = {
    position:"absolute",
    transition:"width 0.3s, height 0.3s, opaticy 0.3s"
}
export default(){
    return(
        <div>
            <LazyImage style={imgStyles} 
              src="/images/skins/park-waves-dark/aside-bg-dark.webp" 
              alt="aisde-bg.webp" />
        </div>
    )
}
```
额外属性：
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|hasChild|`boolean`|-|用于脱壳|

## SpinImage
带 `Spin` 效果的懒加载图片组件，它会有一个占位，示例：
```tsx
import { SpinImage } from "@adminui-dev/antd-layout"

export default(){
    return(
        <div>
            <SpinImage src="/images/welcome.webp" alt="welcome.webp" />
        </div>
    )
}
```
额外属性：
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|hasChild|`boolean`|-|用于脱壳|

## LazyAvatar
懒加载 `Avatar` 组件，返回和接收都是 `ant-design` 的 [`Avatar`](https://ant.design/components/avatar-cn#avatar)原生参数，示例：
```tsx
import { LazyAvatar } from "@adminui-dev/antd-layout"

export default(){
    return(
        <div>
            <LazyAvatar 
              shape="square" 
              size={32} 
              src="/images/user.webp"
              alt="user.webp" />
        </div>
    )
}
```

## LazyPage
专门用于懒加载页面的组件，基于 `react.lazy` 的再封装，增加了一个 `nprogress` 进度条，一般在配置路由时使用，使用示例：
```ts [src/routes.ts]
import { LazyPage } from "@adminui-dev/antd-layout"
import { createBrowserRouter,redirect } from "react-router-dom"

const DashboardLayout = LazyPage(()=>import("@/layouts"))
const WelcomePage = LazyPage(()=>import("@/pages/welcome"))

const routers = createBrowserRouter(
    [
       {path:"/",Component:DashboardLayout,children:[
            {path:"/welcome",Component:WelcomePage}
       ]}
    ]
)
export { routers }
```
