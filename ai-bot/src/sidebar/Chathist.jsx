import React, { useEffect, useState } from 'react'
import './hist.css'

const Chathist = (props) => {
    const {setval,setchid} = props 
    const [chatarray,setarray] =useState([])
    const token = localStorage.getItem('Token');
    useEffect(()=>{
        fetch('http://localhost:1000/api/chathist',{method:'GET',headers:{"Authorization": `Bearer ${token}`}})
        .then((res)=>{
            return res.json()
        }).then(res=>setarray([...res.chat]))
    },[])
    const handlechat = async(id)=>{
        try{
            const res = await fetch(`http://localhost:1000/api/chathist/${id}`)
            const rep = await res.json();
            setchid(id);
            setval(rep.reply)
        }
        catch(err){
            console.log(err.message);
        }
    }
  return (
    <div className='chathist'>
        {
            chatarray.map((ele)=>{
                return (
                    <button key={ele._id} onClick={()=>handlechat(ele._id)}>{ele.title}</button>
                )
            })
        }
    </div>
  )
}

export default Chathist
