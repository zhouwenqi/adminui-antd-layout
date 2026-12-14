---
title: 布局组件
author: zhouwenqi
description: antd-layout最核心的组件是<AntdLayout />, 放置在布局中，通常位于 `src/layouts` 下，而且可能有多个，它们之间的状态效果都是隔离的。
category: 开发指南
---

# 布局组件
最核心的组件 `<AntdLayout />`，放置在布局中，通常位于 `src/layouts` 下，而且可能有多个，它们之间的状态效果都是隔离的，包括存储在浏览器上的配置，使用布局组件后，所有页面都带上配置好的菜单和工具栏及品牌信息，使用布局组件前需要先配置好 [`路由`](./router-menu) 和 [`菜单`](./router-menu#配置菜单) 属性参数，参数一共分两块：`属性` 和 `子元素标签`。

## 使用示例
```tsx [src/layouts/index.tsx]
import { AntdLayout } from "@adminui-dev/antd-layout"
import type { LayoutConfig, MenuData } from "@adminui-dev/antd-layout"

/** menu data */
const menuData:MenuData = {
    name:"",
    path:"/",
    label:"Dashboard",
    children:[
        {name:"welcome",path:"welcome",label:"Welcome"},
        {name:"transaction",path:"transaction",label:"Transaction",children:[
            {name:"order",path:"order",label:"Order"},
            {name:"product",path:"product",label:"Product"},
        ]}
    ]
}
export default function(){  
    // layout config
    const layoutConfig:LayoutConfig = {
        disabledLocale:true,
        layoutType:"leftMenu",  
        primaryColor:"#4dbae9"        
    }
    return(
        <>
            <AntdLayout layoutConfig={layoutConfig} menuData={menuData} />
        </>
    )
}
```

## 布局样式
使用 `<AntdLayout />` 组件统一布局后，页面被划分成`3`块面版，`顶栏`,`侧栏`,`内容`，其中内容区域最大主要显示页面 `pages/*` 中的内容，顶栏和侧栏主要显示菜单，根据不同的配置属性变形样式，如果使用了 `皮肤主题`，会在整体内容底层插槽中加载皮肤元素，这3块内容会根据相应的配置进行透明和模糊。
### 布局面版
- `顶栏`：显示`<HeaderToolbarExtra />`、`品牌信息` 、`用户信息` 、[`菜单`](./router-menu)；
- `侧栏`：显示`<AsideHeader />`、`<AsideFooter />` 、`品牌信息`、`用户信息`、[`菜单`](./router-menu)，侧栏可手动或者自动响应式折叠；
- `内容`：显示`面包屑菜单`、`标题`、`页脚`、`页面内容`；
### 布局菜单
- 启用分隔菜单[`LayoutConfig`](./layout-config#layoutconfig).`splitMenu`之后，菜单会在两个地方都显示，[`LayoutConfig`](./layout-config#layoutconfig).`layoutType`会影响主菜单显示在顶栏(`headMenu`)还侧栏(`leftMenu`)。
- 如果启用了[`LayoutConfig`](./layout-config#layoutconfig).`noneHeader`之后，菜单会强制显示在侧栏，并且丢弃分隔后的子菜单和顶栏，所以此时不要启用分隔菜单，这个功能用于专门定制左右布局效果，例如将整体布局高度定制成为`shadcnui`的`Sidebar`效果，示例配置如下：

```tsx [src/layouts/index.tsx]
import { AntdLayout } from "@adminui-dev/antd-layout"
import type { LayoutConfig } from "@adminui-dev/antd-layout"

export default function layout(){
    const layoutConfig:LayoutConfig = {    
        "layoutType":"leftMenu",
        "collapsedPosition":"top",
        "avatarPosition":"leftBottom",
        "theme":"system",
        "visibleBreadcrumbIcon":"none",
        "asideMenuGroup":true,
        "primaryColor":"#222222",
        "asideMenuInline":true,
        "splitMenu":false,
        "disabledLocale":false,
        "menuItemSelectColor":"invert",
        "largeBrand":true,
        "noneHeader":true,
        "headerTransparent":true,
        "asideTransparent":true,
        "hideTitle":true,
        "containerMargin":8
    }
    return(        
        <AntdLayout layoutConfig={layoutConfig}></AntdLayout>        
    )
}
```
**Sidebar风格样式说明**
- `"noneHeader":true` 将顶部菜单栏移除；
- `"splitMenu":false` 强制菜单不分隔（否则子菜单将丢掉）；
- `"layoutType":"leftMenu"` 强制主菜单在左侧；
- `"asideMenuGroup":true` 如果菜单比较多就分组；
- `"asideMenuInline":true` 如果不想菜单出现滚动条就浮动子菜单；
- `"containerMargin":8` 让容器内容与页面产生边距；
- `"asideTransparent":true` 让sidebar透明；
- 如果想更美观一些可使用[`皮肤主题`](./theme-skin)增加背景特效；

### 固有元素
- `全屏按钮`：用于控制页面全屏效果组件，固定在顶栏工具栏最右边，不能隐藏，可以[`更换图标`](#iconcomponents)；
- `折叠按钮`：用于手动折叠侧栏的组件，可以通过 [`LayoutConfig`](./layout-config#layoutconfig).collapsedPosition 调整展示位置，可以[`更换图标`](#iconcomponents)；
### 品牌信息
品牌Logo和信息（[`LayoutConfig`](./layout-config#layoutconfig).`brandInfo`）展示组件，位置随布局样式 [`LayoutConfig`](./layout-config#layoutconfig).`layoutType` 自动变动（顶栏或侧栏），都始终在左上角，可以设置 [`LayoutConfig`](./layout-config#layoutconfig).`largeBrand` 放大Logo展示，鼠标悬停可展挂载的 `<AntdLayout.BrandPopoverContent>`内容；
### 用户信息
登录用户形象（[`LayoutConfig`](./layout-config#layoutconfig).`userInfo`）展示组件，可设置 [`LayoutConfig`](./layout-config#layoutconfig).`avatarPosition` 展示位置或不显示，鼠标悬停可展挂载的 `<AntdLayout.AvatarPopoverContent>`内容；

## 属性
属性主要配置一些初始化参数，绝大部分可以动态响应。
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|layoutConfig|[`LayoutConfig`](./layout-config#layoutconfig)|-|[布局配置](./layout-config)(包括主题模式、主题颜色、布局类型、菜单展示形态等)|
|menuData|`MenuData`|-|[菜单](./router-menu#menudata)配置数据|
|themeSkins|[`ThemeSkin[]`](./theme-skin#themeskin)|-|[自定义皮肤](./theme-skin#自定义皮肤主题)资源|
|localeMessages|[`Record<string, LocaleMessage>`](./locales#localeMessage)|-|[i18n国际化](./locales)数据|
|locale|`string`|-|强制使用一个地本化(例如：`en-US`)|
|theme|[`Theme`](./layout-config#theme)|-|强制明亮度模式(例如：`light`)|
|layoutIcons|[`IconComponents`]()|-|固有元素图标配置|
|disabledStorageConfig|`bool`|`false`|禁用本地储存配置|
> 属性中的强制参数会覆盖 `layoutConfig` 参数，且 `setLayoutConfig` 修改不起作用。

## 子元素标签
子元素挂载了一些带UI组件，例如：用户信息、品牌信息、扩展工具栏组件等。

```tsx [src/layouts/index.tsx]
import { AntdLayout } from "@adminui-dev/antd-layout"
import { 
  CarryOutOutlined, 
  ProductOutlined, 
  DesktopOutlined 
} from "@ant-design/icons"

export default function layout(){
    return(
        <>
            <AntdLayout layoutConfig={...} menuData={...}>                
                <AntdLayout.HeaderToolbarExtra> 
                    <Button icon={<CarryOutOutlined />}></Button>
                    <Button icon={<ProductOutlined />}></Button>
                    <Button icon={<DesktopOutlined />}></Button>
                </AntdLayout.HeaderToolbarExtra>
            </AntdLayout>
        </>
    )
}
```

| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|BrandPopoverContent|`ReactNode`|-|品牌popover内容|
|AvatarPopoverContent|`ReactNode`|-|用户popover内容|
|HeaderToolbarExtra|`ReactNode[]`|-|工具栏扩展内容|
|AsideHeader|`ReactNode[]`|-|侧栏头部内容|
|AsideFooter|`ReactNode[]`|-|侧栏页脚内容|
|Footer|`ReactNode`|-|正文页脚内容|
|SlotContent|`ReactNode[]`|-|不影响布局的插槽内容|
> 注意 `SlotContent` 挂入的内容在布局外围延伸处，所以只能使用浮动的组件例如：`<Drawer />` 或 `<Modal />`之类的组件，非常适合挂入全局组件配合钩子使用。

## IconComponents
参数是数组类型的长度2，用于状态切换，不能少，多了忽略。

| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|fullScreenIcons|`ReactNode[]`|-|全屏按钮图标|
|collapsedIcons|`ReactNode[]`|-|侧栏折叠按钮图标|
|mobileAsideIcons|`ReactNode[]`|-|移动端侧滑按钮图标|
|expandIcon|`ReactNode[]`|-|菜单展开图标|
|itemMoreIcon|`ReactNode`|-|选项更多图标|
