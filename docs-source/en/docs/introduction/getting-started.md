---
title: Getting Started
author: zhouwenqi
description: Install it directly using `npx create-antd-layout@latest your-project`; it offers a variety of pre-customized templates, making the process quick and convenient.
category: Introduction
---

# Getting Started
The basic development environment requires [Node.js](https://nodejs.org) version 22 or above.

## Installation Method 1 (Recommended)
Use `create-antd-layout@latest` to install; it provides a variety of pre-configured templates, making the process quick and convenient. Example:
```bash
npx create-antd-layout@latest your-project
```

## Installation Method 2
Integrate into an existing project.

### 1. Add `@adminui-dev/antd-layout` to your project

::: code-group
```bash [npm]
npm i @adminui-dev/antd-layout
```

```bash [pnpm]
pnpm i @adminui-dev/antd-layout
```

```bash [yarn]
yarn add @adminui-dev/antd-layout
```

```bash [bun]
bun add @adminui-dev/antd-layout
```
:::

### 2. Add the required dependencies
```json [package.json]
"dependencies": {
    "@adminui-dev/antd-layout": "^1.10.4", // [!code highlight]
    "@ant-design/colors": "^7.2.1",
    "nprogress": "^0.2.0",
    "antd": "^6.1.1",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-intl": "^8.0.4",
    "react-router": "^7.11.0",
    "react-router-dom": "^7.11.0"
}
```

### 3. Configure global routing
::: code-group
```tsx [App.tsx]
// src/App.tsx

import { Suspense } from 'react';
import { PageLoading } from '@adminui-dev/antd-layout';
import 'nprogress/nprogress.css';
import { RouterProvider } from 'react-router';
import { routers } from './routes';

function App() {  
  return (
    <>
      <Suspense fallback={<PageLoading />}>
        <RouterProvider router={routers} />
      </Suspense>
    </>
  )
}

export default App
```

```tsx [routes.ts]
// src/routes.ts

import { LazyPage } from "@adminui-dev/antd-layout"
import { createBrowserRouter,redirect } from "react-router-dom"

const DashboardLayout = LazyPage(()=>import("@/layouts"))
const LoginPage = LazyPage(()=>import("@/pages/login"))
const ConfigPage = LazyPage(()=>import("@/pages/system/config"))
const LogsPage = LazyPage(()=>import("@/pages/system/logs"))
const OrderPage = LazyPage(()=>import("@/pages/transaction/order"))
const ProductPage = LazyPage(()=>import("@/pages/transaction/product"))
const WelcomePage = LazyPage(()=>import("@/pages/welcome"))

const routers = createBrowserRouter(
    [
       {path:"/",Component:DashboardLayout, children:[
        {index:true,loader:()=>redirect("/welcome")},
        {path:"welcome",Component:WelcomePage},
        {path:"system",children:[
            {index:true,loader:()=>redirect("/system/config")},
            {path:"config",Component:ConfigPage},
            {path:"logs",Component:LogsPage}
        ]},
        {path:"transaction",children:[
            {index:true,loader:()=>redirect("/transaction/order")},
            {path:"order",Component:OrderPage},
            {path:"product",Component:ProductPage}
        ]}
       ]},
       { path:"/login",Component:LoginPage }
    ]
)
export { routers }
```
:::

### 4. Use and configure the component in your layout file
::: code-group
```tsx [index.tsx]
// src/layout/index.tsx

import { AntdLayout } from "@adminui-dev/antd-layout"
import menuData from "./menuData";

export default function(){     
    // layout config
    const layoutConfig:LayoutConfig = {
        disabledLocale:true,
        largeBrand:true,    
        brandInfo: {
            logo:"/vite.svg",
            name:"adminui.dev",
            title:"@adminui-dev/antd-layout"
        },
        userInfo: {
            uid:"AdminUI",
            title:"zhouwenqi@me.com",
            avatar:"https://api.dicebear.com/9.x/miniavs/svg?seed=8"
        }
    } 
    return(
        <>
            <AntdLayout layoutConfig={layoutConfig} menuData={menuData} />
        </>
    )
}

```

```tsx [menuData.tsx]
// src/layout/menuData.tsx

import type { MenuData }  from "@adminui-dev/antd-layout";
import { DashboardOutlined, SmileOutlined,BlockOutlined,CarryOutOutlined,ProductOutlined,DesktopOutlined,CodeOutlined,SettingOutlined } from "@ant-design/icons";

const menuData:MenuData = {
    name:"",
    path:"/",
    label:"Dashboard",
    icon:<DashboardOutlined />,
    children:[
        {name:"welcome",path:"welcome",label:"Welcome",icon:<SmileOutlined />},
        {name:"transaction",path:"transaction",label:"Transaction",icon:<BlockOutlined />,children:[
            {name:"order",path:"order",label:"Order",icon:<CarryOutOutlined />},
            {name:"product",path:"product",label:"Product",icon:<ProductOutlined />},
        ]},
        {name:"system",path:"system",label:"System",icon:<DesktopOutlined />,children:[
            {name:"config",path:"config",label:"Config",icon:<SettingOutlined />},
            {name:"logs",path:"logs",label:"Logs",icon:<CodeOutlined />},
        ]},
    ]
}

export default menuData
```
:::

> Note:
> 1. This requires an environment that includes dependencies such as [`ant-design`](https://ant.design/), [`react`](https://reactjs.org/), and [`react-router`](https://reactrouter.com/);
> 2. The menu data in `menuData.tsx` is returned as an `object`, not an `array`;

## Installation Method 3 (adminui-cli)
[`adminui-cli`](https://github.com/zhouwenqi/adminui-cli) is a non-interactive installation method, primarily designed for use as a CLI tool in conjunction with large AI models. Please refer to [`https://github.com/zhouwenqi/adminui-cli`](https://github.com/zhouwenqi/adminui-cli) for further details.
