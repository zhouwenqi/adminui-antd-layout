---
title: Theme Skins
author: zhouwenqi
description: In addition to basic light/dark modes and single-color themes, antd-layout also supports highly customizable appearance themes.
category: Development Guide
---

# Theme Skins

In addition to supporting basic light/dark modes and monochromatic themes, `antd-layout` offers extensive customization of its visual appearance through images and animations—it can even be transformed to adopt a `shadcn-ui` style.
- **Theme**: Refers to the overall layout aesthetic, defined by a primary color (`primaryColor`), a layout configuration (`LayoutConfig`), and Ant Design’s "Design Tokens."
- **Skin**: Involves inserting a custom canvas component—featuring images, SVGs, or animations—into the base layer of the layout. When combined with the theme’s colors, transparency settings, and effects like blur, this creates a richer, more visually appealing UI experience.
> Note: The content in this section focuses exclusively on "Skin"

## System Skins 

Official skin themes can be installed into your project using `npx create-antd-skin@latest`. System skins will be added periodically.

### Installing a System Skin
1. Run `npx create-antd-skin@latest <skin-name>`.
2. If you are unsure of the `<skin-name>`, you can omit it; a list of available skins will be displayed for you to choose from (completing the installation).
3. Set the `skinName` property within `LayoutConfig` (../layout-config#layoutconfig) to activate the skin.

## Custom Theme Skins

Based on the `ThemeSkin` constraints provided by `antd-layout`, you can define more detailed properties and combine them with image-based background assets to create a skin component.

These skins can then be imported into the system just like menu and i18n data. Finally, set `skinName` in `layoutConfig` to activate the theme skin.

### Design Guidelines
The design of a "skin" (theme) should highlight the core visual theme. It must center on the product’s primary color palette, with design elements that align with the product’s overall conceptual direction. Specific requirements include:
- First, it is important to clarify the type for `theme` within `layoutConfig`. In 99% of cases, this value cannot be `system`, because a skin—whether based on images or custom-drawn elements—is almost never compatible with both `light` and `dark` modes simultaneously (if both are required, two separate sets must be designed); you must choose one or the other.
- Keep the overall design clean and purely decorative; visual elements must never interfere with the UI/interactive interface.
- Whenever possible, use CSS, SVG, or Canvas instead of image files.
- Keep image file sizes to a minimum; use the WebP format and implement lazy loading (via [`LazyImage`](./buildin-component#lazyimage)).
- Anticipate the potential reuse of design assets for future pages or components (e.g., assets created for one section might also be needed for login or registration pages).
- It is typically used in conjunction with configurations such as `containerBlur`, `asideBlur`, `headerBlur`, and `asideTransparent` (found in [`LayoutConfig`](./layout-config#layoutconfig)) to create a sense of depth.

### Creating a Custom Skin
```tsx [src/components/skins/blueSkyDark.ts]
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
    "backgroundContent":{BackgroundElement}
}
export { blueSkyDark }
```

The core component of a theme skin is `backgroundContent`. It can be a `JSX` element, or it can be implemented as a functional component (`Component`) to achieve a richer variety of effects:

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
The example above intentionally incorporates features such as multiple images, responsive breakpoints (`useBreakpoint`), and image lazy loading ([`LazyImage`](./buildin-component#lazyimage)) to serve as a reference template.

> 1. You can also use the `defineThemeSkin` helper for a cleaner definition:
> `const blueSkyDark  = defineThemeSkin({...})`
> 2. The `logo` parameter in `ThemeSkin` will override the `logo` parameter found under `BrandInfo` within [`LayoutConfig`](./layout-config/#layoutconfig);
### Using a Skin

```tsx [src/layouts/index.tsx]
import { blueSkyDark } from "@components/skins/blueSkyDark"
import { AntdLayout } from "@adminui-dev/antd-layout"
...
export default function(){   
    // layout config
    const layoutConfig:LayoutConfig = {
        disabledLocale:true,
        largeBrand:true,    
        skinName:"blueSkyDark", // [!code highlight] Using a Skin
    }
    return(
        <AntdLayout 
          layoutConfig={layoutConfig}
          menuData={...} 
          themeSkins={[blueSkyDark]} />        
    )
}
```

> Once a skin is enabled, it is no longer possible to switch the `Theme` or `primaryColor`; the corresponding UI elements and components should be removed.
> `themeSkins` accepts an array because multiple skins can be registered.
### Switching Skins
- For development mode or static switching, simply configure it as follows:
```tsx
const layoutConfig:LayoutConfig = {
    kinName:"blueSkyLight",
}
```
- If dynamic switching is required, use the [`setLayoutConfig`](./layout-config#dynamically-modifying-layout-configuration) method to perform the switch.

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

### Removing a Skin
To deactivate or disable a skin, simply remove `skinName: "blueSkyDark"` from your configuration file. If you wish to disable it dynamically, use a hook to set `skinName` to `''` (an empty string):

```tsx [src/pages/welcome.tsx]
import {
  setSkinConfig,
  useConfigAction,
  useConfigState
} from '@adminui-dev/antd-layout';

export default function(){
  const { setLayoutConfig } = useConfigAction();
  const { layoutConfig } = useConfigState();
  
  const onCleanSkin = () => {
  setLayoutConfig({
    ...layoutConfig,
      skinName: '' // [!code highlight]  
    });
  };
  
  return(
    <button onClick={() => onCleanSkin()}>Change</button>
  );
}
```

## Skin Resource Structure
This structure ensures that both system-installed skin themes and your own custom-defined skin themes follow a consistent, standardized format.
```
your-project/
├── public/                                    # Global assets directory
│   └── images/                                # Images directory
│       └── skins/                             # Skin resources directory
│           ├── blue-sky-dark/                 # A specific skin resource directory
│           │   ├── aside-bg-dark.webp         # Image asset
│           │   ├── header-bg-dark.webp        # Image asset
│           │   └── footer-bg-dark.webp        # Image asset
│           └── blue-sky-light/                # Another skin resource directory
│               ├── aside-bg-light.webp        # Image asset
│               ├── header-bg-light.webp       # Image asset
│               └── footer-bg-light.webp       # Image asset
├── src/                                       # Project source code directory
│   ├── components/                            # Project components directory
│   │   └── warden-skins/                      # Skin themes directory
│   │       ├── blue-sky-dark/                 # A specific skin theme
│   │       │   └── index.tsx                  # Skin component
│   │       ├── blue-sky-light/                # Another skin theme
│   │       │   └── index.tsx                  # Skin component
│   │       └── index.tsx                      # Central export for all skin components
│   ├── layouts/                               # Layouts directory
│   │   ├── index.tsx                          # Main layout component (skins are loaded and used here)
│   │   └── menuData.tsx
│   ├── locales/                               # Localization directory (unrelated to skins)
│   └── pages/                                 # Pages directory (unrelated to skins)
├── tsconfig.json                              # Unrelated to skins
└── package.json                               # Unrelated to skins
```
> Note on `loading` and `using` skins:
> `themeSkins={[blueSkyDark, blueSkyLight]}` loads these two skins into the layout component; however, this does not yet apply them. The actual application occurs only when configured within `LayoutConfig`. You must specify a skin—for example, `skinName:"blueSkyDark"`—to officially enable it.

## Skin Properties
### ThemeSkin
| Name | Type |Default| Description |
|-------|-------|-------|-------|
|name|`string`|-|**Unique identifier**|
|label|`string`|-|Display name|
|author|`string`|-|Author|
|description|`string`|-|Description|
|publishDate|`string`|-|Publish date|
|skinType|[`SkinType`](#skinType)|custom|Skin type|
|layoutConfig|[`LayoutConfig`](./layout-config#layoutconfig)|-|Layout configuration overrides|
|antdToken|`json`|-|ant-design token|
|logo|`string / ReactNode`|-|Brand logo|
|icon|`string`|-|Skin thumbnail|
|headerStyle|`string`|-|Header style|
|asideStyle|`string`|-|Sidebar style|

> Note: Thumbnails must be square; do not use circular images or rounded corners.

### SkinType
- system `string` - System skin (reserved)
- custom `string` - Custom skin
