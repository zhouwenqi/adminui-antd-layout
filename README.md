<div align="center"><a name="readme-top"></a>
  
<img src="./docs/images/logo-dark.png" alt="warden.vip">

# @adminui-dev/antd-layout

This is a layout component based on `ant-design` .

English · [中文](./README-zh_CN.md)
### ❤️ Supports multiple layout styles and custom themes/skins, supports various routing options and operates independently of UMI control, perfect for those who pay attention to detail.

<img src="./docs/images/adminui.github.webp" alt="warden.vip">

[demo👉](https://demo.adminui.dev)

</div>

## ✨ Features

- 🌈 Unified backend interaction experience and style.
- 📦 Ready-to-use integration with a wealth of templates.
- ⚙️ Pluggable components for detailed control.
- 🌍 Supports internationalization.
- 🎨 Supports deeper theme customization.

## 📦 Install

```bash
npm install @adminui-dev/antd-layout --save
```

```bash
yarn add @adminui-dev/antd-layout
```

```bash
pnpm add @adminui-dev/antd-layout
```

```bash
bun add @adminui-dev/antd-layout
```
## 📦 Install dependencies
```json
"@ant-design/colors": "^7.2.1",
"antd": "^6.1.1",
"dayjs": "^1.11.19",
"nprogress": "^0.2.0",
"react": "^19.2.0",
"react-dom": "^19.2.0",
"react-intl": "^8.0.4",
"react-router": "^8.5.3"
```

### 🚁 Build quickly using the `create-antd-layout` template (Recommended)

```bash
npx create-antd-layout@latest your-app
```
> Includes 3 built-in templates: ["adminui-simple", "adminui-max", "adminui-pro"]

### 🚀 Create quickly using `adminui-cli` with pre-configured settings (Ideal for AI agents)
```bash
npx adminui-cli --new --file ./config.json --yes
```

Alternatively, you can use a template directly:
```bash
npx adminui-cli --template adminui-max --project your-app --yes
```
> For a complete list of options, configuration schemas, and non-interactive usage, please refer to the CLI repository: [`adminui-cli`](https://github.com/zhouwenqi/adminui-cli)

## 🔨 Example
### 1. Configure routing
```tsx
// src/routes.ts

import { LazyPage } from "@adminui-dev/antd-layout";
import { createBrowserRouter,redirect } from "react-router";

const DashboardLayout = LazyPage(()=>import("@/layouts"))
const LoginPage = LazyPage(()=>import("@/pages/login"))
const OrderPage = LazyPage(()=>import("@/pages/transaction/order"))
const ProductPage = LazyPage(()=>import("@/pages/transaction/product"))
const WelcomePage = LazyPage(()=>import("@/pages/welcome"))
const ConfigPage = LazyPage(()=>import("@/pages/system/config"))
const LogsPage = LazyPage(()=>import("@/pages/system/logsPage"))
const NotFound = LazyPage(()=>import("@/pages/404"))
/**
 * global router data
 * standard react-router solution
 * reference: https://reactrouter.com/start/data/routing
 *  
 */
const routers = createBrowserRouter(
    [
       { path:"/", Component:DashboardLayout, children: [
        { index:true, loader:()=>redirect("/welcome") },    
        { path:"welcome", Component:WelcomePage},
        { path:"transaction", children: [
            { index:true, loader:()=>redirect("/transaction/order") },
            { path:"order",Component:OrderPage },
            { path:"product",Component:ProductPage }
        ]},
         { path:"system", children:[
            { index:true,loader:()=>redirect("/system/config")},
            { path:"config",Component:ConfigPage },
            { path:"logs",Component:LogsPage }
        ]},        
        { path:"/login",Component:LoginPage },      
       ]},       
       { path:"*",Component:NotFound }
    ]
)

export { routers }

// src/App.tsx
import { Suspense } from 'react';
import 'nprogress/nprogress.css'; 
import { PageLoading } from '@adminui-dev/antd-layout'
import { RouterProvider } from 'react-router'
import { routers } from './routes'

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

### 2. Configure layout files and menus
```tsx
// src/layouts/index.tsx

import { AntdLayout } from "@adminui-dev/antd-layout"
import type { LayoutConfig,MenuData } from "@adminui-dev/antd-layout"

/**
* menu data
*/
const menuData:MenuData = {
    name:"",
    path:"/",
    label:"Dashboard",
    children:[
        {name:"welcome",path:"welcome",label:"Welcome"},
        {name:"transaction",path:"transaction",label:"Transaction",children:[
            {name:"order",path:"order",label:"Order"},
            {name:"product",path:"product",label:"Product"},
        ]},
        {name:"system",path:"system",label:"System",children:[
            {name:"config",path:"config",label:"Config"},
            {name:"logs",path:"logs",label:"Logs"},
        ]},
    ]
}

/**
* dashboard layout
*/
const MainLayout = () => {
  // layout config
  const layoutConfig:LayoutConfig = {
      disabledLocale:true,
      layoutType:"leftMenu"  
  }
  return(
  <>
    <AntdLayout layoutConfig={layoutConfig} menuData={menuData} />
  </>
  )
}
export default MainLayout;
```
For reference 🍸[https://github.com/zhouwenqi/adminui-demo-antd-layout-simple](https://github.com/zhouwenqi/adminui-demo-antd-layout-simple)

## 🔮 Related packages
- [`adminui-cli`](https://github.com/zhouwenqi/adminui-cli) — For creating projects centered on AI agents
- [`antd-router`](https://github.com/zhouwenqi/adminui-antd-router) — A route authentication component that can also automatically generate menus for `antd-layout`.
- [`create-antd-layout`](https://github.com/zhouwenqi/create-antd-layout) — For rapidly scaffolding projects using templates
- [`create-antd-skin`](https://github.com/zhouwenqi/create-antd-skin) — For adding system themes (skins) to existing `antd-layout` projects

## ✅ For more configuration options, please refer to the official documentation.
Website [https://adminui.dev](https://adminui.dev)
Docs [https://adminui.dev/en/docs](https://adminui.dev/en/docs)
