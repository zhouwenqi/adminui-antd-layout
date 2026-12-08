---
title: 主题皮肤
author: zhouwenqi
description: antd-layout除了支持基本的明暗度、单色主题效果以外，还可以高度自定义外观主题。
category: 开发指南
---

# 主题皮肤
`antd-layout` 除了支持基本的明暗度、单色`主题`效果以外，还可以通过图片和动画高度自定义外观主题，还能让整体变妆为 `shadcn-ui` 风格。
- `主题`：是通过主题颜色`primaryColor`、布配置布[`LayoutConfig`](./layout-config#layoutconfig)、ant-design的 `Design Token` 配置的布局整体效果；
- `皮肤`：通过插槽的形式在整体布局底层插入一张用图片、SVG、动画等定制的画布组件，再结合`主题`的颜色和透明度、模糊等特效组成更丰富美观的UI交互体验；
> 注意：本章内容所都是围绕`皮肤`来说明。

## 系统皮肤
官方提供的皮肤主题，可以通过 `npx create-antd-skin@latest` 安装到项目里，系统皮肤会不定期增加。
### 安装系统皮肤
1. 运行`npx create-antd-skin@latest <skin-name>`。
2. 如果不知道`<skin-name>`可不填，会自动列出皮肤名进行选择（安装完成）。
3. 设置[`LayoutConfig`](./layout-config#layoutconfig)的`skinName`皮肤名称（正式启用）。

## 自定义皮肤主题
可以基于 `antd-layout` 提供的 `ThemeSkin` 约束参数，配置更细致的关键属性配合图片背景素材，组织成皮肤组件，然后像 `菜单` 和 `国际化` 数据一样装入组件内部，再设置 `layoutConfig` 中的 `skinName` 即可启用皮肤主题了。

### 设计准则
设计 `皮肤` 是为了突显主题视觉，要以产品主题色为核心，设计元素要与产品思路相呼应，具体呈现在：
- 首先要明确配置中 `layoutConfig` 中 `theme` 的类型，99%的情况下该值不可能是 `system` , 因为使用图片或绘制的皮肤几乎不可能同时兼容 `light` 或 `dark `（如果需要就设计两套），只能选其一；
- 整体简洁，只为点缀，视觉内容绝不能影响UI交互界面；
- 能用 `css` 和 `svg`、`canvas` 样式解决的，尽量不要使用图片；
- 图片文件体积尽量小，尽可能用 `webp` 压缩格式，使用懒加载（[`LazyImage`](./buildin-component#lazyimage)）；
- 预约素材元素给之后的页面和组件使用，例如：登录和注册页可能需要用到这些素材的。
- 一般搭配[`LayoutConfig`](./layout-config#layoutconfig)的 `containerBlur`,`asideBlur`,`headerBlur`,`asideTransparent`等配置产生层次感。

### 定制皮肤
```tsx [src/components/skins/blueSkyDark.tsx]
import type { ThemeSkin } from "@adminui-dev/antd-layout"

const BackgroundElement = (<div>
  <img style={{width:"100%"}} src="/images/skins/blue-sky/bg.webp" alt="bg.webp" />
</div>)

const blueSkyDark:ThemeSkin = {
    "name":"blueSkyDark",    
    "skinType":"custom",
    "backgroundColor":"#090a0b",
    "layoutConfig":{
        "theme":"dark",
        "primaryColor":"#4dbae9",        
        "noneHeader":false,
        "hideBorder":false,
        "asideBlur":true,
        "headerBlur":true,
        "largeBrand":true,
        "containerBlur":true,
        "menuItemSelectColor":"primary",
    },        
    "logo":"/images/skins/blue-sky/app-logo-light.webp",
    "icon":"/images/skins/blue-sky/skin-icon-dark.webp",
    "backgroundContent":{ BackgroundElement }
}
export { blueSkyDark }
```

主题皮肤最核心的是 `backgroundContent`，它可是`JSX`元素，也可以用函数组件 `Component` 实面更多丰富的效果：
```tsx [src/components/skins/blueSkyDark.tsx]
import { LazyImage } from "@adminui-dev/antd-layout"
import type { ThemeSkin } from "@adminui-dev/antd-layout"
import { Grid } from "antd"
const { useBreakpoint } = Grid

const ImageBackground=()=>{  
    const { xs } = useBreakpoint()
    const leftStyle = xs ? {"height":"100%"} : {"width:":"260px"}    
    return (
       <div style={skinBgStyles}>
            <LazyImage 
              style={{...leftStyle,...imgStyles,top:"0px"}} 
              src="/images/skins/park-waves-dark/aside-bg-dark.webp" 
              alt="aisde-bg.webp" />
            <LazyImage 
              style={{...imgStyles,width:"90%",top:"0px",right:"0px"}} 
              src="/images/skins/park-waves-dark/header-bg-dark.webp" 
              alt="header-bg.webp" />
            <LazyImage 
              style={{...imgStyles,height:"80px",bottom:"0px",right:"0px"}} 
              src="/images/skins/park-waves-dark/footer-bg-dark.webp" 
              alt="footer-bg-dark.webp" />
        </div>
    )
}

const blueSkyDark:ThemeSkin = {
    "name":"blueSkyDark",    
    "skinType":"custom",
    "backgroundColor":"#090a0b",
    "layoutConfig":{
        "theme":"dark",
        "primaryColor":"#4dbae9",        
        "noneHeader":false,
        "hideBorder":false,
        "asideBlur":true,
        "headerBlur":true,
        "largeBrand":true,
        "containerBlur":true,
        "menuItemSelectColor":"primary",
    },        
    "logo":"/images/skins/blue-sky/app-logo-light.webp",
    "icon":"/images/skins/blue-sky/skin-icon-dark.webp",
    "backgroundContent":<ImageBackground />
}
export { blueSkyDark }
```
上面示例特意使用到了多图、响应式断点（`useBreakpoint`）、图片懒加载（[`LazyImage`](./buildin-component#lazyimage)）功能作为样版示例。
> 1. 可以使用 `defineThemeSkin` 方法配置更方便
> `const blueSkyDark  = defineThemeSkin({...})`
> 2. `ThemeSkin` 中的 `logo` 参数会覆盖 [`LayoutConfig`](./layout-config/#layoutconfig)  中 [`BrandInfo`](./layout-config/#brandinfo) 下的 `logo` 参数；
### 使用皮肤
```tsx [src/layouts/index.tsx]
import { blueSkyDark } from "@components/skins/blueSkyDark"
import { AntdLayout } from "@adminui-dev/antd-layout"
...
export default function(){   
    // layout config
    const layoutConfig:LayoutConfig = {
        disabledLocale:true,
        largeBrand:true,    
        skinName:"blueSkyDark",  // [!code highlight] 使用皮肤
    }
    return(
        <AntdLayout 
          layoutConfig={layoutConfig} 
          menuData={...} 
          themeSkins={[blueSkyDark]} />        
    )
}
```
> 一旦启用了皮肤，就不能在切换 `Theme` 和 `primaryColor`了，相应的交互和组件应该移除掉。
> `themeSkins` 接收的是数组，因为可能有多个皮肤。
### 切换皮肤
- 开发模式或静态切换，只需要设置即可：
```tsx
const layoutConfig:LayoutConfig = {
    skinName:"blueSkyLight",
}
```
- 如果需要动态切换，使用 [`setLayoutConfig`](../layout-config#动态修改布局配置) 方法进行切换
```tsx [src/pages/welcome.tsx]
import { 
  setSkinConfig, 
  useConfigAction, 
  useConfigState 
} from '@adminui-dev/antd-layout';

export default function(){
    const { setLayoutConfig } = useConfigAction();
    const { layoutConfig } = useConfigState();
    const onChangeSkin=()=>{
        const config = setSkinConfig(layoutConfig,"blueSkyLight") // [!code highlight]  
        setLayoutConfig({
            ...config,
            skinName:"blueSkyLight"
        })
    }
    return(
        <button onClick={()=>{onChangeSkin()}>Change</button>
    )
}
```

### 卸载皮肤
这里指停用或禁用皮肤，直接将 `skinName:"blueSkyDark"` 从配置文件移除即可，如果想动态停用，用钩子将 `skinName` 设为 `''`：

```tsx [src/pages/welcome.tsx]
import { 
  setSkinConfig, 
  useConfigAction, 
  useConfigState 
} from '@adminui-dev/antd-layout';

export default function(){
    const { setLayoutConfig } = useConfigAction();
    const { layoutConfig } = useConfigState();

    const onCleanSkin=()=>{         
        setLayoutConfig({
            ...layoutConfig,
            skinName:'' // [!code highlight]  
        })
    }
    return(
        <button onClick={()=>{onCleanSkin()}>Change</button>
    )
}
```

## 皮肤资源结构
此结构可以保证系统安装的皮肤主题与你自己定义的皮肤主题保持统一规范
```
your-project/
├── public/                                    # 全局资源目录
│   └── images/                                # 图片目录
│       └── skins/                             # 皮肤资源目录
│           ├── blue-sky-dark/                 # 其中一个皮肤资源目录
│           │   ├── aside-bg-dark.webp         # 图片资源
│           │   ├── header-bg-dark.webp        # 图片资源
│           │   └── footer-bg-dark.webp        # 图片资源
│           └── blue-sky-light/                # 另一个皮肤资源目录
│               ├── aside-bg-light.webp        # 图片资源
│               ├── header-bg-light.webp       # 图片资源
│               └── footer-bg-light.webp       # 图片资源
├── src/                                       # 项目代码目录
│   ├── components/                            # 项目组件目录
│   │   └── warden-skins/                      # 皮肤主题目录
│   │       ├── blue-sky-dark/                 # 其中一个皮肤主题
│   │       │   └── index.tsx                  # 皮肤组件
│   │       ├── blue-sky-light/                # 另一个皮肤主题
│   │       │   └── index.tsx                  # 皮肤组件
│   │       └── index.tsx                      # 统一导出所有皮肤组件
│   ├── layouts/                               # 布局目录
│   │   ├── index.tsx                          # 布局主组（皮肤在此载入和使用）
│   │   └── menuData.tsx 
│   ├── locales/                               # 目录化目录（与肤皮肤无关）
│   └── pages/                                 # 页面目录（与肤皮肤无关）
├── tsconfig.json                              # 与肤皮肤无关
└── package.json                               # 与肤皮肤无关
```
> 关于 `载入` 与 `使用` 皮肤的说明：
> `themeSkins={[blueSkyDark,blueSkyLight]}` 这是载入两个皮肤到布局组件中，但还没有应用效果，只有当在配置文件 `LayoutConfig` 中指定一个皮肤 `skinName:"blueSkyDark"` 才算正式启用。

## 皮肤属性
### ThemeSkin
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|name|`string`|-|**唯一名称**|
|label|`string`|-|显示名称|
|author|`string`|-|作者|
|description|`string`|-|描述|
|publishDate|`string`|-|发布时间|
|skinType|[`SkinType`](#skinType)|custom|皮肤类型|
|layoutConfig|[`LayoutConfig`](./layout-config#layoutconfig)|-|布局类型|
|antdToken|`json`|-|ant-design官方token配置|
|logo|`string / ReactNode`|-|品牌Logo|
|icon|`string`|-|皮肤缩略图（300×300）|
|headerStyle|`string`|-|布局头部样式|
|asideStyle|`string`|-|布局侧滑样式|

> 注意：缩略图是正方形，不要使用圆图或者加圆角

### SkinType
- system `string` - 系统皮肤（保留）
- custom `string` - 自定义皮肤
