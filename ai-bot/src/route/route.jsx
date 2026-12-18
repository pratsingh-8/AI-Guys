import {BrowserRouter, createBrowserRouter} from 'react-router-dom'
import Home from '../homepage/Home'
import Login from '../login page/Login'
import App from '../App'
import Register from '../register/Register'
import Sidebar from '../sidebar/Sidebar'
import Protect from '../Protect'
export const route = createBrowserRouter([
    {
        path:'/',element:<Home/>
    }
    ,{
        path:'/login',element:<Login/>
    },{
        path:'/rag',element:<App/>
    },{
        path:'/regi',element:<Register/>
    },{
        path:'/sidebar',element:(
            <Protect child={<Sidebar/>}/>
        )
    }
])
