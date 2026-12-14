---
title: Routing and Authentication
author: zhouwenqi
description: This guide covers how to implement authentication logic for projects using `react-router` alongside the `<AntdLayout />` component. It also introduces the `@adminui-dev/antd-router` package, which provides a pre-built solution for faster and more comprehensive authentication setup.
category: Development Guide
---

# Routing and Authentication
This chapter focuses on `route-based authentication`. For detailed routing rules, please refer to the [Data Mode](https://reactrouter.com/start/data/routing) documentation for [react-router](https://reactrouter.com/). The `<AntdLayout />` component itself is decoupled from authentication; it merely consumes menu data. Consequently, routing, authentication, and menu configuration must all be handled before the application reaches the `<AntdLayout />` layer. Given that authentication logic can vary significantly—ranging from server-side processing and hybrid client-server approaches to simple route-level access control—this guide outlines a recommended strategy, which you should adapt to suit your specific project requirements. 

## Custom Authentication
In scenarios where authentication is handled on the front end, the following workflow is recommended:
1. The user logs in and obtains a credential (`token`).
2. Before entering the layout page, the route passes through a middleware (`authMiddleware`) to perform basic identity authentication. During the initial request, the application fetches user information (including authorized resources/permissions) from the API and caches it within the application context.
3. Subsequently, a second middleware (`permissionMiddleware`) compares the user's permissions (e.g., `user: { permissions: [...] }`) against the permissions defined for the route (e.g., `handle: { permissions: [...] }`). If the check passes, the user context information is provided.
4. Once authenticated, the route uses a `loader` to supply the user context, while also preparing the menu data and page-level authorization utilities.
5. If menu items associated with specific permissions need to be hidden, the menu structure must be filtered or regenerated at a higher level using the raw route data and the user's permission information.
6. Finally, the application proceeds to the unified layout page (`<AntdLayout />`).

## Authentication via the `AntdRouterProvider` Component
If you are using version `^2.x` or higher of `@adminui-dev/antd-layout`, you can utilize the `<AntdRouterProvider />` component from `@adminui-dev/antd-router` to automate both authentication and menu generation. This approach is more efficient and convenient: it allows you to define routes and menus in a single location and requires only a simple configuration for fetching user information—eliminating the need to write custom authentication middleware. To get started, install `@adminui-dev/antd-router`:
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

**Usage Example:**
### 1. Configure `user information` and `token` acquisition methods:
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
> User information `AppUser` needs to inherit `UserInfo`, which has `permissions:string[]` field.
::: details Example Response for Retrieving User Information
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

### 2. Configuring Routes and Menus
Menu properties such as `name`, `path`, and `label` are automatically derived from the route configuration. Other menu-specific parameters should be defined within the `handle` object. Notably, any route that utilizes the `<AntdLayout />` component must include the `antd-layout: true` flag; this is required for the system to correctly generate the menu tree and inject the necessary middleware.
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
*global router data 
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
      { index:true,loader:()=>redirect("./welcome") }, 
      { path:"welcome",Component:WelcomePage }, 
      { path:"workbench",children:[ 
        { index:true,loader:()=>redirect("./monitoring") }, 
        { path:"notifications",Component:NotificationsPage }, 
        { path:"monitoring",Component:MonitoringPage,handle:{"permissions":["monitoring:view"]}} 
      ]}, 
      { path:"transaction",children:[ 
        { index:true,loader:()=>redirect("./order") }, 
        { path:"order",Component:OrderPage,handle:{permissions:["amdin-order"]}}, 
        { path:"product",Component:ProductPage,handle:{icon:<BrickWallShield />}} 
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
Notes
- Important: For any route that uses the `<AntdLayout />` layout, you must include `antdLayout: true` within its `handle` property.
- `AdminRouteObject` maintains the full structure of the standard `RouteObject` while adding specific constraints; you may also use the standard `RouteObject` directly.
- Routes using the `<AntdLayout />` layout must define a `label` parameter within their `handle` property, as the root path cannot automatically generate a label value.
- If a route does not require authentication, set `public: true` within its `handle` property.
- If a route page does not require the layout menu, set `layout: false` within its `handle` property.
- If a route page does not require a themed background, set `background: false` within its `handle` property.

### 3. Binding Route Data to `AntdRouterProvider`
In `App.tsx`, replace `<RouterProvider />` with `<AntdRouterProvider />`.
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
### 4. Handling the `AntdLayout` Component
By default, `<AntdLayout />` automatically retrieves menu data from the context. If you have explicitly configured `menuData`, you should remove that configuration, as `<AntdLayout />` will prioritize the menu data provided via its props.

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
### 5. In-Page Authorization
`@adminui-dev/antd-router` provides built-in hooks for in-page authorization, allowing for more granular control over page UI logic. Usage example:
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
        <Button>Manage user</Button>
      )}
      
      {hasAllPermissions(["user:read", "user:export"]) && (
        <Button>Export user</Button>
      )}
    </div>
  )
}
```

## Related Properties
### AntdRouterProviderProps
Properties for the global Antd router component
| Parameter | Type | Default Value | Description |
|-------|-------|-------|-------|
|router|[`DataRouter`](https://reactrouter.com/api/data-routers/RouterProvider#router)|-|Processed route data|
|fallback|`ReactNode`|-|Component displayed during page loading|

### AuthState
User Authentication
| Parameter | Type | Default | Description |
|-------|-------|-------|-------|
|user|[`User`](#user)|-|Information of the currently logged-in user|
|status|[`AuthStatus`](#authstatus)|-|Authentication status|
|error|`unknown \| null`|-|Error status when retrieving user information|

### AuthStore
User Authentication Store Object
| Parameter | Type | Default | Description |
|-------|-------|-------|-------|
|getSnapshot|`() => AuthState<User>`|-|Snapshot of the authenticated user state|
|getUser|`() => User \| null`|-|Retrieves authenticated user information|
|subscribe|`(listener: () => void) => () => void`|-|Subscribes to authentication status changes|
|refreshUser|`(request?: Request) => Promise<User \| null>`|-|Refreshes the authenticated user information|
|setUser|`(user: User) => void`|-|Sets the authenticated user|
|clear|`() => void`|-|Clears the authentication state|
|reset|`() => void`|-|Resets the authentication state|

### AuthStoreOptions
Parameters for creating an authentication store
| Parameter | Type | Default | Description |
|-------|-------|-------|-------|
|getUser|` (request?: Request) => User \| null \| Promise<User \| null>`|-|Function to retrieve user information|

### AntdAuthOptions
Parameters for configuring user authentication for Antd-based routing
| Parameter | Type | Default | Description |
|-------|-------|-------|-------|
|authStore|[`AuthStore<User>`](#authstore)|-|User credential store object|
|getToken|`(request: Request) => string \| null \| undefined \| Promise<string \| null \|`|-|Function to retrieve the authentication token| undefined>`|-|Method for retrieving token credentials|
|loginPath|`string`|/login|URL to redirect to when credentials are missing|
|forbiddenPath|`string`|/403|URL to redirect to when access is denied (insufficient permissions)|
|redirectParam|`string`|-|Redirect parameter|

### AntdRouterOptions
Parameters required for creating Antd routes.
Extends the parameters required by the [`createBrowserRouter`](https://reactrouter.com/api/data-routers/createBrowserRouter#createbrowserrouter) method.
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
|auth|[`AntdAuthOptions<User>`](#antdauthoptions)|-|User credential storage|

### AntdRouteHandle
Type definition for Antd route `handle`.
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
|antdLayout|boolean|-|Indicates that the route uses the [`AntdLayout`](./layout-component) component|
|public|boolean|-|Indicates that authentication is not required|
|permissions|string[]|-|Required permissions to access the route|
|label|string|-|Display label|
|[key: string](./router-menu#menudata)|unknown|-|Menu data (`MenuData`)|

> If a route is already within a layout component but you wish to bypass the authentication mechanism, you can set `public` to `true`.
> For example, if you have a login or registration page that requires no authentication, should not include the layout menu, but still needs to retain the theme/background styling, you can configure it more precisely: `{ public: true, layout: false, background: true }`.

## Related Methods
### createAntdBrowserRouter
Creates an Antd-based router for use with `AntdRouterProvider`.

Parameters:
| Parameter | Type | Default | Description |
|-------|-------|-------|-------|
|routes|[`RouteObject[]`](https://reactrouter.com/start/data/route-object)|-|Raw route data|
|options|[`AntdRouterOptions<User>`](#antdrouteroptions)|-|AntdRouter configuration options|

Return value:
| Parameter Name | Type | Default Value | Description |
|-------|-------|-------|-------|
|-|[`DataRouter`](https://reactrouter.com/api/data-routers/RouterProvider#router)|-|Transformed route data|

### createAuthStore
Creates an authentication user store object.

Parameters:
| Parameter | Type | Default | Description |
|-----------|-------|---------|-------------|
| options | [`AuthStoreOptions<User>`](#antdrouteroptions) | - | AntdRouter configuration options |

Returns:
| Parameter | Type | Default | Description |
|-----------|-------|---------|-------------|
| - | [`AuthStore<User>`](#authstore) | - | User credential store object |

## Related Types
### User
A custom user type that extends [`UserInfo`](./layout-config#userinfo): `<User extends UserInfo>`

### AuthStatus
User authentication status:
- idle `string` - Idle
- loading `string` - Loading
- authenticated `string` - Authenticated
- unauthenticated `string` - Unauthenticated
- error `string` - Error
