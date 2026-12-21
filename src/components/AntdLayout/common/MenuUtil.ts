import type { MenuData } from "@adminui-dev/layout"
import type { AntdMenuData } from "../typings"
import { type IntlShape } from "react-intl"

/**
 * flatten menu data
 * @param menuData root menu data
 * @returns 
 */

const flattenMenuData=(menuData:MenuData[]):Record<string,MenuData>=>{
  return menuData.reduce((acc,node)=>{
    const {children,...item}= node
    acc[item.path!] = item
    if(children) {
      Object.assign(acc,flattenMenuData(children))
    }    
    return acc
  },{} as Record<string,MenuData>)
}
/**
 * separate menu data
 * @param antdMenuData menu data
 * @param selectKeys 
 * @returns current select keys
 */
function separateMenuData(antdMenuData:AntdMenuData[],selectKeys?:string[]){    
    let rootMenuItems:AntdMenuData[]=[]
    let childrenMenuItems:AntdMenuData[]=[]
    antdMenuData.forEach((item)=>{        
        if(item.key == selectKeys![1]){
            childrenMenuItems = item.children ?? []
        }
        const menu = {...item,children:undefined}
        rootMenuItems.push(menu)
    })   
    return {rootMenuItems,childrenMenuItems}
}

/**
 * transform antd-menu data 
 * @param menuData menu data
 * @returns 
 */
const transformToAntdMenuData=(menuData?:MenuData[],selectKeys?:string[])=>{    
    let antdMenuData:AntdMenuData[]=[]
    if(menuData == undefined || menuData.length <= 0) {
        return undefined
    }
    menuData.forEach((item)=>{
        if(item.layout != false){        
            let menuItem = getAntdMenuItem(item,selectKeys)
            menuItem.children = transformToAntdMenuData(item.children,selectKeys)
            antdMenuData.push(menuItem)
        }
    })
    return antdMenuData
}

/**
 * Return dynamic path internationalization ID
 * @param actualPath path
 * @param params params
 * @returns 
 */
function reverseMsgId(actualPath:string, params:any) {
  let template = actualPath;
  const entries = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null)
    .sort((a, b) => String(b[1]).length - String(a[1]).length);

  for (const [key, value] of entries) {
    const re = new RegExp(`(^|/)${escapeRegExp(String(value))}(?=/|$)`, 'g');
    template = template.replace(re, `$1{${key}}`);
  }

  return template;
}

function escapeRegExp(s:string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * locale menu data
 * @param menuData menu data
 * @param intl i18n shape
 * @returns 
 */
const localeMenuData=(menuData?: MenuData[],intl?:IntlShape):MenuData[] | undefined =>{
  if (!menuData) return undefined;
  return menuData.map(item => {   
    const menuLabel = getMenuLabel(item,intl)
    const updatedNode = {
      ...item,
      label: menuLabel,
    }
    if (item.children) {
      updatedNode.children = localeMenuData(item.children,intl)
    }
    return updatedNode;
  })
}

const getLocalLabel=(path:string,name:string,label?:string,intl?:IntlShape,params?:any)=>{
    if(intl){
      const msgPath = reverseMsgId(path,params);
      const msgId = "menu" + msgPath.replaceAll("/",".")
      return intl.formatMessage({id:msgId,defaultMessage:label || name})
    }else{
      return label || name
    }
}

const getMenuLabel=(menuData:MenuData,intl?:IntlShape)=>{
  const path = menuData.path || ""
  return getLocalLabel(path,menuData.name,menuData.label,intl,menuData.params)
}

/**
 * get antd menu item
 * @param menuDataItem menu data item
 * @returns 
 */
const getAntdMenuItem=(menuDataItem:MenuData,selectKeys?:string[]) =>  {
    const keys = selectKeys ?? []
    const key = menuDataItem.path || menuDataItem.name;  
    const icon = menuDataItem.selectedIcon && keys.includes(key) ? menuDataItem.selectedIcon : menuDataItem.icon
    const antdMenu:AntdMenuData = {
        key:key,
        label:menuDataItem.label || menuDataItem.name,
        icon:icon,
        extra:menuDataItem.extra, 
        title:menuDataItem.label   
    }
    return antdMenu
}

export {separateMenuData,transformToAntdMenuData,localeMenuData,getAntdMenuItem,getMenuLabel,flattenMenuData}