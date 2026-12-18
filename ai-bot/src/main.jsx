import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import{RouterProvider} from 'react-router-dom'
import './index.css'
import { route } from './route/route.jsx'

createRoot(document.getElementById('root')).render(
  <RouterProvider router={route}/>
)
