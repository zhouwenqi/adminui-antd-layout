import { LazyPage } from "@adminui-dev/antd-layout"
import { createBrowserRouter,redirect } from "react-router"

const DashboardLayout = LazyPage(()=>import("./layouts"))
const WelcomePage = LazyPage(()=>import("./pages/welcome"))
const ProfilePage = LazyPage(()=>import("./pages/profile"))
const SettingsPage = LazyPage(()=>import("./pages/settings"))

/**
 * global router data
 * standard react-router solution
 * reference: https://reactrouter.com/start/data/routing
 *  
 */
const routers = createBrowserRouter(
    [
        {path:"/",Component:DashboardLayout, children:[
            {index:true,loader:()=>redirect("/welcome")},
            {path:"welcome",Component:WelcomePage},
            {path:"profile",Component:ProfilePage},
            {path:"settings",Component:SettingsPage},
        ]}
    ]
)

export { routers }