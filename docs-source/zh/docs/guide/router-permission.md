---
title: 路由和鉴权
author: zhouwenqi
description: 引导基于react-router路由为<AntdLayout />布局项目设计鉴权逻辑，同时介绍已封装好的@adminui-dev/antd-router组件进行更全面快速的鉴权布署。
category: 开发指南
---

# 路由和鉴权
本章内容围绕`路由鉴权`展开，路由详细规则请参考：[react-router](https://reactrouter.com/) 的 [Data Mode](https://reactrouter.com/start/data/routing)，`<AntdLayout />`组件本身与鉴权是解耦不关干的，它只接受菜单数据，所以`路由`、`鉴权`和`菜单`都需要在进入`<AntdLayout />`之前先完成，由于鉴权逻辑多样化（有的放在服务端处理、有的前后端配合处理、有的只鉴权路由等），这里只阐述鉴权推荐方案，实际情况按各自需求灵活应用。

## 自定义鉴权
假设场景轮到前端鉴权，推荐鉴权流程设计出下：
1. 用户登录先拿到凭据（`token`)；
2. 进入布局页之前路由通过中间件（`authMiddleware`)进行基本身份`auth`鉴权，第一次会请求API获取用户信息（包含拥有的权限资源）并缓存放入上下文；
3. 再通过中间件（`permissionMiddleware`)利用户权限资源（`user:{permissions:[...]`）对路由配置权限（`handle:[permissions:[...]`）进行鉴权校验，通过后下发用户上下文信息；
4. 通过后路由用`loader`下发用户上下文信息，并整理好`菜单数据`和页面级鉴权工具；
5. 如果需要隐藏关联鉴权的菜单项，需要在外层额外通过原始路由数据和用户权限信息进行菜单的过滤或重新生成；
6. 最后进入统一布局页（`<AntdLayout />`）；

## 使用`AntdRouterProvider`组件鉴权
如果你的`@adminui-dev/antd-layout`版本是<Badge type="tip" text="^2.x" />以上，可以配合使用`@adminui-dev/antd-router`的`<AntdRouterProvider />`组件自动鉴权和生成菜单，会更加方便快捷，该组件可以将路由和菜单放在一起声明，同时只需要简单的配置好用户信息获取方式即可，无需另外写中间件鉴权，使用需要先安装 `@adminui-dev/antd-router`：
::: code-group
```bash [npm]
npm i @adminui-dev/antd-router
```

```bash [pnpm]
pnpm i @adminui-dev/antd-router
```

```bash [yarn]
yarn add @adminui-dev/antd-router
```

```bash [bun]
bun add @adminui-dev/antd-router
```
::: 

**使用示例：**
### 1. 配置`用户信息`和`token`获取方式：
```ts [src/router/auth.ts]
// src/router/auth.ts
import type { UserInfo } from "@adminui-dev/antd-layout";
import { createAuthStore } from "@adminui-dev/antd-router";

export interface AppUser extends UserInfo {
  username?: string;
}

/** One store per browser application/router instance. */
export const authStore = createAuthStore<AppUser>({
  getUser: async () => {
    const token = localStorage.getItem("access_token");
    const response = await fetch("http://localhost:3001/api/auth/me", {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    if (response.status === 401) return null;
    if (!response.ok) throw new Error(`Failed to load current user: ${response.status}`);
    return (await response.json()) as AppUser;
  },
});

export function getAccessToken(): string | null {
  return localStorage.getItem("access_token");
}
```
> 用户信息`AppUser`需要继承`UserInfo`，它带有`permissions:string[]`字段。
::: details 获取用户信息返回示例
```json{7}
{
  id: "10001",
  uid: "apple",
  username: "apple",
  nickname: "red apple",
  email: "apple@me.com",
  permissions: [
    "dashboard:view",
    "system:user:list",
    "system:user:create",
    "system:role:list",
  ],
}
```
:::

### 2. 配置路由和菜单
菜单`name`,`path`,`label`都是会默认取至路由，菜单其它参数和特殊参数都配置在`handle`中，其中注意使用`<AntdLayout />`布局的路由一定要加上`antd-layout:true`参数作为标记才能有效生成菜单数和插入中间件（`Middleware`)，
::: code-group
```tsx{27} [src/router/routes.tsx]
// src/router/routes.tsx
import { LazyPage} from "@adminui-dev/antd-layout"
import {createAntdBrowserRouter, type AdminRouteObject} from "@adminui-dev/antd-router"
import { redirect } from "react-router"
import { BrickWallShield } from "lucide-react"
import { authStore, getAccessToken, type AppUser } from "./auth.js";

const DashboardLayout = LazyPage(()=>import("@/layouts"))
const LoginPage = LazyPage(()=>import("@/pages/login"))
const OrderPage = LazyPage(()=>import("@/pages/transaction/order"))
const ProductPage = LazyPage(()=>import("@/pages/transaction/product"))
const WelcomePage = LazyPage(()=>import("@/pages/welcome"))
const NotificationsPage = LazyPage(()=>import("@/pages/workbench/notifications"))
const MonitoringPage = LazyPage(()=>import("@/pages/workbench/monitoring"))
const NotFound = LazyPage(()=>import("@/pages/404"))
const AccessFound = LazyPage(()=>import("@/pages/403"))
/**
 * global router data
 * standard react-router solution
 * reference: https://reactrouter.com/start/data/routing  
 */
const routers:AdminRouteObject[]=
[
    { 
      path:"/",
      Component:DashboardLayout,
      handle:{ "antd-layout":true, label:"Dashboard" },   
      children:[
          {index:true,loader:()=>redirect("./welcome")},  
          {path:"welcome",Component:WelcomePage},    
          {path:"workbench",children:[
              {index:true,loader:()=>redirect("./monitoring")},            
              {path:"notifications",Component:NotificationsPage},
              {path:"monitoring",Component:MonitoringPage,handle:{"permissions":["monitoring:view"]}}
          ]},
          {path:"transaction",children:[
              {index:true,loader:()=>redirect("./order")},
              {path:"order",Component:OrderPage,handle:{permissions:["amdin-order"]}},
              {path:"product",Component:ProductPage,handle:{icon:<BrickWallShield />}}
          ]}
      ]
    },  
    { path:"/login",Component:LoginPage },   
    { path:"/403",Component:AccessFound},   
    { path:"*",Component:NotFound}
]

export const router = createAntdBrowserRouter<AppUser>(routers, {
  auth: {
    authStore,
    getToken: () => getAccessToken(),
    loginPath: "/login",
    forbiddenPath: "/403",
  },
  basename: "/",
});
```
```tsx{17} [src/layouts/index.tsx]
import { AntdLayout } from "@adminui-dev/antd-layout"
import type { LayoutConfig } from "@adminui-dev/antd-layout"

const layoutConfig:LayoutConfig = {
    layoutType:"leftMenu",  
    asideMenuInline:true,
    hideAsideMenuDataEmpty:true,
    skinName:"parkWavesLight",
    collapsedPosition:"center",
    menuIconSize:16,
    disabledLocale:false,
    menuItemSelectColor:"default",
    largeBrand:true,
}
export default function Dashboard(){    
    return(
      <AntdLayout layoutConfig={layoutConfig} />
    )
}
```
:::
注意说明
- 切记：使用`<AntdLayout />`布局的路由一定要在`handle`中加上`antdLayout:true`；
- `AdminRouteObject`完全保留原`RouteObject`结构，只是做了一层约束，直接使用`RouteObject`也可以的；
- 使用`<AntdLayout />`布局的路由需要在`handle`设置`label`参数，因为根路径无法生成`label`值；
- 如果该路由不需要鉴权，就在`handle`中设置`public:true`;
- 如果该路由页面不需要布局菜单，就在`handle`中设置`layout:false`;
- 如果该路由页面不需要皮肤背景，就在`handle`中设置`background:false`;

### 3. 绑定路由数据到`AntdRouterProvider`
在`App.tsx`中使用`<AntdRouterProvider />` 替换 `<RouterProvider />`
```tsx{11} [src/App.tsx]
// src/App.tsx
import './App.css'
import { PageLoading } from '@adminui-dev/antd-layout'
import { AntdRouterProvider } from '@adminui-dev/antd-router'
import { router } from "./router/routes"
import "nprogress/nprogress.css"

function App() {  
  return (
    <>      
      <AntdRouterProvider router={router} fallback={<PageLoading />} />
    </>
  )
}
export default App
````
### 4. 布局组件`AntdLayout`处理
默认状态下<AntdLayout />会自动上下文获取菜单数据，如果已配置了菜单数据`menuData`，需要删掉配置即可，因为`<AntdLayout />`仍然率先使用属性配置菜单数据。
```ts
export default function layout(){
    return(
        <>
          <AntdLayout layoutConfig={layoutConfig} menuData={menuData} /> // [!code --]
          <AntdLayout layoutConfig={layoutConfig} /> // [!code ++]
        </>
    )
}
```
### 5. 页面内鉴权
`@adminui-dev/antd-router`同时提供一些已封装好的页面内鉴权钩子，更细致的处理页面UI逻辑。使用示例：
```tsx [src/pages/user.tsx]
// src/pages/user.tsx
import { usePermission } from "@adminui-dev/antd-router";
export default function UserPage(){
  const {
      hasPermission,
      hasAnyPermission,
      hasAllPermissions,
  } = usePermission();
  return(
    <div>
      {hasPermission("user:create") && (
        <Button>Create user</Button>
      )}

      {hasAnyPermission(["user:edit", "user:delete"]) && (
        <Button>Manager user</Button>
      )}

      {hasAllPermissions(["user:read", "user:export"]) && (
        <Button>Export user</Button>
      )}      
    </div>
  )
}
```

## 相关属性
### AntdRouterProviderProps
全局Antd路由组件属性
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|router|[`DataRouter`](https://reactrouter.com/api/data-routers/RouterProvider#router)|-|转换过的路由数据|
|fallback|`ReactNode`|-|页面加载效果组件|

### AuthState
用户认证
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|user|[`User`](#user)|-|当前登录用户信息|
|status|[`AuthStatus`](#authstatus)|-|状态|
|error|`unknown \| null`|-|获取用户信息状态|

### AuthStore
用户认证存储对象
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|getSnapshot|`() => AuthState<User>`|-|认证用户快照信息|
|getUser|`() => User \| null`|-|认证用户信息|
|subscribe|`(listener: () => void) => () => void`|-|订阅认证状态|
|refreshUser|`(request?: Request) => Promise<User \| null>`|-|刷新认证用户|
|setUser|`(user: User) => void`|-|设置认证用户|
|clear|`() => void`|-|清除认证状态|
|reset|`() => void`|-|重置认证状态|

### AuthStoreOptions
创建认证用户存储参数
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|getUser|` (request?: Request) => User \| null \| Promise<User \| null>`|-|请求获取用户信息|

### AntdAuthOptions
创建Antd路由需要的用户认证参数
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|authStore|[`AuthStore<User>`](#authstore)|-|用户凭据存储对象|
|getToken|`(request: Request) => string \| null \| undefined \| Promise<string \| null \| undefined>`|-|获取token凭据方法|
|loginPath|`string`|/login|没有凭据跳转登录页地址|
|forbiddenPath|`string`|/403|没有权限跳转页面地址|
|redirectParam|`string`|-|跳转参数|

### AntdRouterOptions
创建Antd路由需要的参数
扩展[`createBrowserRouter`](https://reactrouter.com/api/data-routers/createBrowserRouter#createbrowserrouter)的方法所需参数
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|auth|[`AntdAuthOptions<User>`](#antdauthoptions)|-|用户凭据存储|

### AntdRouteHandle
Antd路由handle类型
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|antdLayout|boolean|-|标记路由采用[`AntdLayout`](./layout-component)组件布局|
|public|boolean|-|不需要鉴权|
|permissions|string[]|-|路由访问权限要求|
|label|string|-|显示标签|
|[key: string](./router-menu#menudata)|unknown|-|菜单`MenuData`数据|

> 如果路由已在布局组件中但又不想使用鉴权机制，可以将`public`设为`true`；
> 例如登录页和注册页不需要鉴权，又不想使用布局菜单，同时又想保留主题皮肤背景效果的，可以更细致的设置：`{ public: true, layout: false, background: true }`

## 相关方法
### createAntdBrowserRouter
创建AntdRouterProvider布局路由

入参：
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|routes|[`RouteObject[]`](https://reactrouter.com/start/data/route-object)|-|原始路由数据|
|options|[`AntdRouterOptions<User>`](#antdrouteroptions)|-|AntdRouter路由参数|

返回参数：
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|-|[`DataRouter`](https://reactrouter.com/api/data-routers/RouterProvider#router)|-|转换过的路由数据|

### createAuthStore
创建认证用户存储对象

入参：
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|options|[`AuthStoreOptions<User>`](#antdrouteroptions)|-|AntdRouter路由参数|

返回参数：
| 参数名 | 类型 |默认值| 说明 |
|-------|-------|-------|-------|
|-|[`AuthStore<User>`](#authstore)|-|用户凭据存储对象|

## 相关类型
### User
继承[`UserInfo`](./layout-config#userinfo)的自定义用户:`<User extends UserInfo>`

### AuthStatus
用户认证状态
- idle `string` - 空闲
- loading `string` - 加载中
- authenticated `string` - 已授权
- unauthenticated `string` - 未授权
- error `string` - 错误
