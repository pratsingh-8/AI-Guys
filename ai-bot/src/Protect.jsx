import React from 'react'
import Login from './login page/Login'
import { Navigate, replace,} from 'react-router-dom'

const Protect = ({child}) => {
    try{
        console.log(child)
        const token = localStorage.getItem('Token')
        if(!token){
            return <Navigate to='/login' replace/>;
        }
        return child
    }
    catch(err){
        console.log(err.message);
    }
    
}

export default Protect
