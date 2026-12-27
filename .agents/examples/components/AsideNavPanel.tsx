import { SettingOutlined } from "@ant-design/icons"
import { AsideContentItem } from "@adminui-dev/antd-layout"
import { useIntl } from "react-intl"

/**
 * This is an example of an extended footer component for a side-sliding layout.
 * @returns 
 */
const SettingsNavBar = () => {
  const intl = useIntl()
  return (
    <AsideContentItem icon={<SettingOutlined size={14} />} to="/system/settings">
      <div style={{display:"flex", gap:"8px",alignItems:"center",paddingBlock:"8px"}}>                
          <span style={{textOverflow:"ellipsis",overflow:"hidden"}}>{intl.formatMessage({id:"menu.system.settings"})}</span>
      </div>        
    </AsideContentItem>
  )
}
export { SettingsNavBar }
