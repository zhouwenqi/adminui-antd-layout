import { useConfigState } from "@adminui-dev/layout"
import styles from "./index.module.css"
import { ROLE_ASIDE_CONTENT_ITEM, ROLE_ASIDE_FOOTER, ROLE_ASIDE_HEADER, useMainCollapsed } from "./MainContext"
import { theme } from "antd"
import type {AsideContentItemProps,AsideItemProps} from "./typings"
import { useNavigate } from "react-router"
const {useToken} = theme

/**
 * Slide-out Panel Add-on
 * @param props 
 * @returns 
 */
function AsideContentItem(props:AsideContentItemProps){
    const collapsed = useMainCollapsed()    
    const {layoutConfig} = useConfigState()
    const {token} = useToken()
    const iconSize = layoutConfig.menuIconSize ?? "16px"
    const navigate = useNavigate();

    let boxStyles:React.CSSProperties = {      
        justifyContent:"flex-start",
        paddingInline: token.padding,
        paddingBlock: token.paddingXXS,
        marginInline: token.Menu?.itemMarginInline,
        marginBlock: token.Menu?.itemMarginBlock,
        height:token.Menu?.itemHeight,
        gap:`${layoutConfig.compact ? 8 : 10 }px`
    }
    if(collapsed){        
        boxStyles = {
            ...boxStyles, 
            width:"100%",
            paddingInline:`calc(50% - calc(${iconSize} / 2))`,            
        }
    }
    if (!props.icon &&  collapsed){
        return <></>
    }
    const onPressHandler=()=>{
        if(props.to){
            navigate(props.to)
        }
        if(props.href){
            document.location.href = props.href
        }        
    }

    var classes = [styles.siderContentItem]
    if(props.href || props.to){
        classes.push(styles.siderContentItemLink)
    }

    return(       
        <div className={classes.join(" ")} onClick={()=>{onPressHandler()}} style={boxStyles}><div>{props.icon}</div><div style={{opacity: collapsed ? "0" : "1"}}>{props.children}</div></div>
    )
}

function AsideFooter(props: AsideItemProps){
    const { children,hasChild = false } = props
    const panel = hasChild ? children : <div className={styles.siderContentBox}>{children}</div>
    return(
        <>{panel}</>
    )
}
function AsideHeader(props: AsideItemProps){
    const { children,hasChild = false } = props
    const panel = hasChild ? children : <div className={styles.siderContentBox}>{children}</div>
    return(
        <>{panel}</>
    )
}

AsideContentItem.displayName = "AsideContentItem"
AsideHeader.displayName = "AsideHeader"
AsideFooter.displayName = "AsideFooter"

AsideHeader.role = ROLE_ASIDE_HEADER
AsideFooter.role = ROLE_ASIDE_FOOTER
AsideContentItem.role = ROLE_ASIDE_CONTENT_ITEM

export { AsideContentItem, AsideHeader, AsideFooter }