import { createConfigActionContext,createConfigStateContext,getLayoutTheme,useLayoutRouter, defaultConfig as initConfig, } from "@adminui-dev/layout"
import type { LayoutConfig, RootLayoutProps, Language, ConfigActionDispatcher,ConfigStateDispatcher, ThemeSkin, SkinType,LayoutTheme } from "@adminui-dev/layout"
import { useEffect, useMemo, useState,useRef } from "react"
import {ConfigProvider,App,theme as antdTheme} from 'antd'
import  "./index.css"
import type { IconComponents, LocaleMessage } from "./typings"
import { IntlProvider } from "react-intl"
import MainLayout from "./MainLayout"
import { DEFAULT_PRIMARY_COLOR, generate, getBlackColors, getWhiteColors } from './common/ColorUtil'
import { AsideHeader, AsideFooter} from "./AsidePanel"
import { getStorageConfig, setSkinConfig, setStorageConfig } from "./common/StringUtil"
import { transformMenuData} from "./common/RouteUtil"
import { useMatches } from "react-router"
import { ContainerFooter } from "./Container"
import { AvatarPopoverContent } from "./AvatarPanel"
import { BrandPopoverContent } from "./BrandPanel"
import { SlotPanel } from "./SlotPanel"
import { ToolbarExtraItems } from "./ToolbarPanel"

// localStorage key for Local
const LOCALE_STORAGE_KEY = "adminui-locale"

// Blacklist and whitelist
const blackColors = getBlackColors()
const whiteColors = getWhiteColors()

// get language list
const getLanguages=(data:Record<string, LocaleMessage>):Language[]=>{
    let languages:Language[] = []
    Object.entries(data).forEach(([key, value])=>{           
        languages.push({
            name:value["name"],
            locale:key,
            flag:value["flag"]
        })        
    })
    return languages
}

// get theme skin list
const getThemeSkins=(data:ThemeSkin[]):Record<string,ThemeSkin[]>=> {
    let skinsMap:Record<SkinType,ThemeSkin[]> = {
        "system":[],
        "custom":[]
    }
    data.forEach((item)=>{
        if(item.skinType == "system"){
            skinsMap["system"].push(item)
        }else{
            skinsMap["custom"].push(item)
        }
    })

    return skinsMap
}

// get current theme
const getCurrentThemeSkin=(skinName:string, skinMap:Record<SkinType,ThemeSkin[]>):ThemeSkin | undefined => {
    let themeSkin = undefined
    Object.entries(skinMap).forEach(([_, value])=>{   
        value.forEach((item)=>{
            if(item.name == skinName){
                themeSkin = item
            }
        })   
    })
    return themeSkin
}


/**
 * adminui-dev / antd layout
 * @param props layout properites
 * @returns 
 */
function AntdLayout(props:RootLayoutProps<LocaleMessage> & { 
    layoutIcons?:IconComponents,
 }){    

    const match = useMatches()[0]
    const {pathname} = match
    const layoutRouter = useLayoutRouter();
   
    const defaultConfig = {...initConfig, ...props.layoutConfig,...( props.disabledStorageConfig ? {} : getStorageConfig(pathname)) }  
    // skins
    let themeSkins = props.themeSkins || []
    const themeSkinsData = useMemo(()=>{ return getThemeSkins(themeSkins)},[themeSkins])

    const defaultLocale = props.locale || localStorage.getItem(LOCALE_STORAGE_KEY) as string || defaultConfig.locale || "en-US" 

    const routerMenuData =  props.menuData || layoutRouter?.matchMenuData(pathname)

    const menuData = routerMenuData ?  transformMenuData("/",match,[routerMenuData]) : []

    const stateConfig = useMemo(()=>{ 
        if(defaultConfig.skinName){
            const currentThemeSkin =  getCurrentThemeSkin(defaultConfig.skinName,themeSkinsData)
            return setSkinConfig(defaultConfig,currentThemeSkin)
        }
        return defaultConfig 
    },[defaultConfig.skinName])

    const [layoutConfig,setLayoutConfig] = useState<LayoutConfig>(stateConfig)       
    const [locale,setLocale]=useState<string>(defaultLocale)
    const [layoutTheme,setLayoutTheme] = useState<LayoutTheme>(()=>{return getLayoutTheme(layoutConfig.theme!)})
    const LayoutStateProviderContext = createConfigStateContext()
    const LayoutActionProviderContext = createConfigActionContext()    
    
   
    // locale data
    let localeMessageData:Record<string,LocaleMessage> = props.localeMessages || {}

    // language list
    const languages = useMemo(()=>{ return getLanguages(localeMessageData) },[localeMessageData])   

    // setter current locale
    const setCurrentLocale=(locale:string)=>{
        localStorage.setItem(LOCALE_STORAGE_KEY,locale)
        setLocale(locale)
        
    } 
    document.documentElement.lang = locale
    document.documentElement.style.setProperty('--pageload-bar-color', layoutConfig.primaryColor!);
 
    // save theme to localStorage
    const themeRef = useRef(layoutConfig.theme)
    useEffect(()=>{
        const root = window.document.documentElement
        themeRef.current = layoutConfig.theme
        root.classList.remove("light", "dark")         
        if (layoutConfig.theme === "system") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"  
            root.classList.add(systemTheme)
            setLayoutTheme(systemTheme)
            return
        }        
        root.classList.add(layoutConfig.theme as string) 
        setLayoutTheme(layoutConfig.theme == "dark" ? "dark" : "light")
    },[layoutConfig.theme]) 


    useEffect(() => {
        const handler = (e:MediaQueryListEvent) => {
            const root = document.documentElement        
            if (themeRef.current === "system") {
                const systemTheme = e.matches ? "dark" : "light"
                root.classList.remove("light", "dark")
                root.classList.add(systemTheme)
                setLayoutTheme(systemTheme)
            }
        }
        const media = window.matchMedia("(prefers-color-scheme: dark)")
        media.addEventListener("change", handler)

        return () => media.removeEventListener("change", handler)
    }, [])

    const currentSkinData = useMemo(()=>{ 
        
        if(layoutConfig.skinName){
            return getCurrentThemeSkin(layoutConfig.skinName,themeSkinsData)
        }     
        return undefined   
     },[themeSkins,layoutConfig.skinName]) 

    const onChangeLayoutConfig=(config:LayoutConfig)=>{        
        setLayoutConfig(config)
        if(!props.disabledStorageConfig){
            setStorageConfig(config,pathname)
        }
    }

    const configStatusContext:ConfigStateDispatcher =  useMemo(()=>({
        layoutConfig,              
        locale,        
        languages,
        originalConfig:props.layoutConfig,
        themeSkin:currentSkinData,
        themeSkinMap:themeSkinsData
    }),[languages,locale,languages,themeSkinsData,currentSkinData,layoutConfig])

    const configActionContext:ConfigActionDispatcher = useMemo(()=>({
        setLayoutConfig:onChangeLayoutConfig,     
        setLocale:setCurrentLocale,
    }),[])    
    
    // antd locale data
    const currentLocaleData = localeMessageData[locale] || localeMessageData["en-US"];
    const direction =  ['he', 'ar', 'fa', 'ku'].filter(lng => locale.startsWith(lng)).length ? 'rtl' : 'ltr';

    // antd token styles
    let algorithms = layoutTheme === "dark" ? [antdTheme.darkAlgorithm] : [antdTheme.defaultAlgorithm] 
    let menuIconSize = layoutConfig.menuIconSize || 14
    const iconMarginInlineEnd = layoutConfig.menuIconSize ? (menuIconSize - 10) * 0.1 + 10 : 10
    if(layoutConfig.compact){
        algorithms.push(antdTheme.compactAlgorithm)
        menuIconSize -= 2;
    }

    const backColors = layoutTheme === "dark" ? whiteColors : blackColors
    const foreColors = layoutTheme === "dark" ? blackColors : whiteColors
    const primaryColors = generate(layoutConfig.primaryColor || DEFAULT_PRIMARY_COLOR)

    let menuStyles:any = {
        "darkSubMenuItemBg":"transparent",
        "subMenuItemBg":"transparent",      
        "iconSize":menuIconSize,
        "fontSize":layoutConfig.menuFontSize || 14,
        "itemMarginInline": layoutConfig.flated ? 0 : 4,
        "iconMarginInlineEnd":iconMarginInlineEnd,
        "activeBarHeight": layoutConfig.compact ? 2 : 4,
        "darkPopupBg": blackColors[4],        
    }

    if(layoutConfig.menuItemSelectColor){
        let resolvedStyles: Partial<typeof menuStyles> = {}
        switch (layoutConfig.menuItemSelectColor) {
            case "invert":
                resolvedStyles = {
                    itemActiveBg: backColors[0],
                    itemSelectedBg: backColors[3],
                    itemSelectedColor: foreColors[2],
                    darkItemActiveBg: backColors[0],
                    darkItemSelectedBg: backColors[3],
                    darkItemSelectedColor: foreColors[2],
                }
            break

            case "primary":
                resolvedStyles = {
                    itemActiveBg: primaryColors[1],
                    itemSelectedBg: layoutConfig.primaryColor,
                    itemSelectedColor: whiteColors[2],
                    darkItemActiveBg: primaryColors[1],
                    darkItemSelectedBg: layoutConfig.primaryColor,
                    darkItemSelectedColor: whiteColors[2],
                }
            break

            case "default":
                if(layoutConfig.noneHeader){
                    resolvedStyles = {
                        itemActiveBg: foreColors[1],
                        itemSelectedBg: foreColors[5],
                        itemSelectedColor: layoutConfig.primaryColor,
                        darkItemActiveBg: foreColors[1],
                        darkItemSelectedBg: foreColors[3],
                        darkItemSelectedColor: layoutConfig.primaryColor,
                    }
                }
            break
        }

        menuStyles = {
            ...menuStyles,
            ...resolvedStyles,
        }
    }

    let layoutStyles = {
        "siderBg":"transparent",
        "triggerBg":"transparent",
        "lightSiderBg":"transparent",
        "lightTriggerBg":"transparent"
    }

    const antdToken = currentSkinData ? currentSkinData.antdToken : {}
    // antd theme config
    const antdThemeConfig = {
        algorithm:algorithms,
        token:{
            colorPrimary:layoutConfig.primaryColor,     
            borderRadius:layoutConfig.flated ? 0 : 6,
            colorLink:layoutConfig.colorLink,
            ...antdToken
        },
        components:{
            "Menu":menuStyles,
            "Layout":layoutStyles
        }
    }

    const modalToken = {
      mask: {
        blur: false,
      },
    }

    const drawerToken = {
      mask: {
        blur: false,
      },
    }

    return(
        <LayoutStateProviderContext.Provider value={configStatusContext}>
            <LayoutActionProviderContext.Provider value={configActionContext}>
                    <ConfigProvider theme={antdThemeConfig} locale={currentLocaleData?.antdLocale} direction={direction} modal={modalToken} drawer={drawerToken} prefixCls="adminui">
                        <App style={{height:"100%",width:"100%"}}>
                            <IntlProvider locale={locale} messages={currentLocaleData?.messages}>
                                <MainLayout menuData={menuData} layoutIcons={props.layoutIcons}>{props.children}</MainLayout>                                                            
                            </IntlProvider>
                        </App>
                    </ConfigProvider>
            </LayoutActionProviderContext.Provider>
        </LayoutStateProviderContext.Provider>
    )
}

AntdLayout.AsideHeader = AsideHeader
AntdLayout.AsideFooter = AsideFooter
AntdLayout.Footer = ContainerFooter
AntdLayout.AvatarPopoverContent = AvatarPopoverContent
AntdLayout.BrandPopoverContent = BrandPopoverContent
AntdLayout.SlotContent = SlotPanel
AntdLayout.HeaderToolbarExtra = ToolbarExtraItems

export {AntdLayout}