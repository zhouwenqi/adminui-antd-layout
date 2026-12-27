import { AntdLayout } from "@adminui-dev/antd-layout"
import type { LayoutConfig, MenuData } from "@adminui-dev/antd-layout"
import { SettingsNavBar } from "../../components/AsideNavPanel"
import { ThemeButton } from "../../components/ThemeButton"
import { BrandPopoverPanel, UserPopoverPanel } from "../../components/PopoverPanel"

/**
* menu data
*/
const menuData:MenuData = {
    name:"",
    path:"/",
    label:"Dashboard",
    children:[
        {name:"welcome",path:"welcome",label:"Welcome"},
        {name:"profile",path:"profile",label:"Profile"}
    ]
}

/**
 * Primarily demonstrates the slide-out panel extension sub-component.
 * 
 * @returns 
 */
export default function(){      
    // layout config
  const layoutConfig:LayoutConfig = {
      disabledLocale:true,
      layoutType:"leftMenu"  
  }
  return(
  <>
    <AntdLayout layoutConfig={layoutConfig} menuData={menuData}>
        <AntdLayout.AsideFooter>
            <SettingsNavBar />
        </AntdLayout.AsideFooter>
        <AntdLayout.HeaderToolbarExtra>
            <ThemeButton />
        </AntdLayout.HeaderToolbarExtra>      
        <AntdLayout.BrandPopoverContent>
            <BrandPopoverPanel />
        </AntdLayout.BrandPopoverContent>
        <AntdLayout.AvatarPopoverContent>
            <UserPopoverPanel />
        </AntdLayout.AvatarPopoverContent>  
    </AntdLayout>
  </>
  )
}