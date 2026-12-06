import { ROLE_SLOT_CONTENT} from "./MainContext"
interface SlotPanelProps {
  children?: React.ReactNode;
  hasChild?:boolean
}
/**
 * Solt - layout
 * @param props 
 * @returns 
 */
function SlotPanel({ children, hasChild}: SlotPanelProps){
    const panel = hasChild ? children : <div style={{position:"absolute",top:"0px",zIndex:"1000"}}>{children}</div>
    return(
        <>
            { panel }
        </>
    )
}
SlotPanel.displayName = "SlotContent"
SlotPanel.role = ROLE_SLOT_CONTENT

export {SlotPanel}