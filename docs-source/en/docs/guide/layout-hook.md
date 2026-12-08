---
title: Global Hooks
author: zhouwenqi
description: Global hooks refer to hooks provided by antd-layout used within <AntdLayout>. They are designed for global layout and container-level state management and methods.
category: Development Guide
---

# Global Hooks

Global hooks refer to hooks provided by `antd-layout` and used within `<AntdLayout>`. They are designed for global layout and container-level state management and methods.

## Usage
```tsx [src/pages/welcome.tsx]
import { useConfigAction, useConfigState } from '@adminui-dev/antd-layout';

export default function(){    
    const { layoutConfig } = useConfigState() // [!code highlight] read-only 
    const { setLayoutConfig } = useConfigAction() // [!code highlight] write

    const onUpdateChange=()=>{
      setLayoutConfig({
        ...layoutConfig,
        layoutType:'headMenu'
      });
    }
    return(
        <div>
            <p>primaryColor: {layoutConfig.primaryColor}</p>
            <p>layoutType: {layoutConfig.layoutType}</p>
            <p>
              <button onClick={()=>{onUpdateChange()}}>Update</button>
            </p>
        </div>
    )
}
```
## useConfigAction
Access hooks for methods related to modifying layout configurations; example:
```tsx
import { useConfigAction } from '@adminui-dev/antd-layout'; // [!code highlight]
export default function() { 
    const { setLayoutConfig, setLocale } = useConfigAction();
    const onConfigChange=()=>{
      setLayoutConfig({
        ...layoutConfig,
        primaryColor:'#ff6600'
      })
    }
    return(
        <div>
            <button onClick={()=>{onConfigChange()}}>Config</button>
            <button onClick={()=>{setLocale('en-US')}}>Locale</button>
        </div>
    )
}
```
** Return parameters **
- setLayoutConfig [`(config:LayoutConfig)=>void`](./layout-config#layoutconfig) - Update layout configuration
- setLocale `(locale:string)=>void` - Set internationalization language

## useConfigState
Hooks for retrieving data such as layout configurations, skins, and languages; examples:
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
** Return parameters **
- layoutConfig [`LayoutConfig`](./layout-config#layoutconfig) - Current layout configuration
- locale `string` - Current locale
- originalConfig [`LayoutConfig`](./layout-config#layoutconfig) - Original layout configuration
- themeSkin [`ThemeSkin`](./theme-skin#themeskin) - Current theme skin
- themeSkinMap `Record<SkinType,ThemeSkin[]>` - All available theme skins
- languages [`Language[]`](./locales#language) - Loaded language list
- menuDataMap `Record<string,MenuData[]>` - Menu data mapping

## useContainerOutlet
Hooks related to container content, examples:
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
** Return parameters **
- title `string`- Page title
- breadcrumbData `any[]` - Breadcrumb data
- footer `ReactNode`- Container footer content
- toolbar `ReactNode` - Container toolbar content

## useMainCollapsed
A hook for retrieving the collapsed state of the side menu; it returns a `bool` value. Example:
```tsx
import { useMainCollapsed } from '@adminui-dev/antd-layout';
export default function() { 
    const collapsed = useMainCollapsed();  // [!code highlight]
    return(
        <div>
            { collapsed ? <label>submit</label> : <button>Submit</button> }
        </div>
    )
}
```

## useBrandPopover
Brand popover hook, example:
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
** Return parameters **
- close `void`- Close brand popover

## useAvatarPopover
User popover hooks, example:
```tsx
import { useAvatarPopover } from '@adminui-dev/antd-layout';
export default function() { 
    const { close } = useAvatarPopover(); // [!code highlight]   
    return(
        <div>
            <button onClick={()=>{ close() }}>Close</button>
        </div>
    )
}
```
** Return parameters **
- close `void`- Close user popover

> Except for `useConfigAction` and `useConfigState`, all other hooks are only effective when used under the `<Container />` [Container](./container) component。

### Custom Global Hooks
You can use [`zustand`](https://zustand.docs.pmnd.rs/) to manage component state, then mount the component into the extension slot of the layout component [`<SlotContent />`](./layout-component/#child-element-tags) to make it available globally:

::: code-group
```tsx [Drawers.tsx]
// Define component state
import { AntdLayout } from "@adminui-dev/antd-layout";
import { ProfileDrawer, UserDrawer } from "@/components/Drawers";

export type User = {
  id: number,
  uid: string,
  realName: string,
  avatarUrl: string,
  email?: string,
  disabled?: boolean,
  lastDate?: string,
  createDate: string
}
type UserState = {
  openDetails: boolean;
  detailsRecord?: User;
  showDetails: (user?: User) => void;
  hideDetails: () => void;
};
const useUserStore = create<UserState>((set) => ({
  openDetails: false,
  detailsRecord: undefined,
  showDetails: (user) => set({ detailsRecord: user, openDetails: true }),
  hideDetails: () => set({ openDetails: false }),
}));

function UserDetailsDrawer(props:DrawerProps&{ user?:User }){
  return (
    <>
      <Drawer {...props} title="User details">
        <Descriptions bordered items={...} />
      </Drawer>
    </>
  )
}

function UserDrawer() {
  const openDetails = useUserStore((s) => s.openDetails);
  const detailsRecord = useUserStore((s) => s.detailsRecord);
  const hideDetails = useUserStore((s) => s.hideDetails);
  return <UserDetailsDrawer 
    dept={detailsRecord} 
    open={openDetails} 
    onClose={hideDetails} size={500} />;
}
export { useUserStore, UserDrawer }
```

```tsx{10} [index.tsx]
// Mount the component
import { AntdLayout } from "@adminui-dev/antd-layout";
import { UserDrawer } from "@/components/Drawers";

export default function () {
...
return(
    <AntdLayout layoutConfig={...}  menuData={...}>
      <AntdLayout.SlotContent>
        <UserDrawer />
      </AntdLayout.SlotContent>
    </AntdLayout>
  )
}

```

```tsx [welcome.tsx]
// Usage (same for other pages)
import { useUserStore, UserDrawer } from "@/components/Drawers";
export default function () {
  const user = {
    id:7,
    uid: "Scapegoat",
    realName: "Scapegoat",
    email: "zhouwenqi@me.com",
    avatarUrl: "https://api.dicebear.com/9.x/miniavs/svg?seed=8",
    lastDate: '2022/12/8 23:24',
    createDate:'2022/12/8 23:24'
  }
  const showUserDetails=()=>{
    useUserStore.getState().showDetails(user); // [!code highlight]
  }
  return(
    <div>
      <button onClick={()=>{ showUserDetails() }}>User details</button>
    </div>
  )
}
```
:::
> Note: To prevent content injected into `SlotContent` from unexpectedly expanding the layout, a wrapper `div` is applied by default. If you are confident that your components will not disrupt the layout—or if they are already affected by this wrapper—you can use the `hasChild` prop to remove the wrapper: `<AntdLayout.SlotContent hasChild>`
