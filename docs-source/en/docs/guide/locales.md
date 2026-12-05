---
title: Internationalization
author: zhouwenqi
description: Internationalization in antd-layout is implemented using react-intl and is designed to stay as consistent as possible with the ant-design structure.
category: Development Guide
---

# Internationalization

Internationalization in `antd-layout` is implemented using `react-intl` and is designed to stay as consistent as possible with the `ant-design` structure.

## i18n Data

All localization data is stored under `src/locales`, using standard language codes as folder names. For better organization, data can be further split by pages and business domains.

For example:
- `menus.ts` is used for [menu i18n](./router-menu#menu-localization)
- `pages.ts` is used for page-level translations
- `components.ts` is used for component-level translations

These conventions are not strictly required, but they help keep the project more maintainable. The key requirement is that the final merged structure passed into the layout component is correct.

You should also merge Ant Design's built-in i18n data together with your own, as shown below:

::: code-group
```ts [zh-CN.ts]
// src/locales/zh-CN.ts

import components from "./zh-CN/components";
import menus from "./zh-CN/menus";
import pages from "./zh-CN/pages";
    
export default {
    ...menus,
    ...pages,
    ...components,
    "skin.blue.label":"蔚蓝天空"
}
```

```ts [en-US.ts]
// src/locales/en-US.ts

import components from "./en-US/components";
import menus from "./en-US/menus";
import pages from "./en-US/pages";
    
export default {
    ...menus,
    ...pages,
    ...components,
    "skin.blue.label":"Azure sky"
}
```

Using i18n in Layout
:::

```tsx [src/layouts/index.tsx]
import { AntdLayout } from "@adminui-dev/antd-layout"
import type { LayoutConfig, LocaleMessage } from "@adminui-dev/antd-layout"
import menuData from "./menuData"
import antdZhCN from 'antd/locale/zh_CN'
import antdEnUS from 'antd/locale/en_US'
import zhCN from "@/locales/zh-CN"
import enUS from "@/locales/en-US"

const localeMessages:Record<string,LocaleMessage> = {   
    "zh-CN":{
        locale:antdZhCN.locale,
        name:"简体中文",
        flag:"🇨🇳",
        messages:zhCN,   // [!code highlight]          
        antdLocale:antdZhCN  // [!code highlight]  
    },
    "en-US":{
        locale:antdEnUS.locale,
        name:"English",
        flag:"🇺🇸",
        messages:enUS,  // [!code highlight]  
        antdLocale:antdEnUS  // [!code highlight]
    },
}
const layoutConfig:LayoutConfig = {
    layoutType:"leftMenu",  
    asideMenuInline:true,        
}

export default function(){
    return(
        <AntdLayout 
          layoutConfig={...} 
          menuData={...} 
          localeMessages={localeMessages} />
    )
}
```

> Note: The `keys` in `localeMessages` must be correct and follow standard language code conventions.
>

> Also note that `ant-design` requires its own `import antdZhCN from antd/locale/zh_CN`, which is merged here for convenience.

## Content localization
You can use standard react-intl APIs directly.

::: code-group
```tsx [useIntl]
import { useIntl } from 'react-intl'

export default function(){
    const intl = useIntl()
    const skinName = intl.formatMessage({id:`skin.blue.label`})   // [!code highlight]  
    return(
        <span>{skinName}</span>
    )
}
```
```tsx [FormattedMessage]
import { FormattedMessage } from 'react-intl'

export default function(){
    return(
        <FormattedMessage
            id='skin.blue.label'
            description='skin name'
            defaultMessage='blue'
            />
    )
}

```
:::

## Switching Languages
The above only configures supported languages. The `[layout component](../layout-component)` defaults to `en-US`，or reads the value stored in the browser.
You can switch languages using the global hook [`setLocale`](./layout-hook#useconfigaction).
```tsx [src/pages/welcome.tsx]
setLocale("zh-CN")
```

## Getting the Language List
You can access the currently loaded languages via the [useConfigState](./layout-hook#useconfigstate) hook. This can be used to build a `language` switcher.
### Language
- name `string` - Display name
- locale `string` - Locale code
- flag `string` - Country flag identifier

### LocaleMessageData 
- locale `string` - Regional language
- name `string` - Name
- flag `string` - Flag icon
- messages `Record<string, string>` - Localized data

### LocaleMessage
- antdLocale `string` - ant-design locale data
- locale `string` - Regional language
- name `string` - Name
- flag `string` - Flag icon
- messages `Record<string, string>` - Localized data
