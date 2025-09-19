import React,{useContext} from 'react'
import './index.css'
import { authContext } from "../../context/context";


const ProfilePage = () => {
      const auth = useContext(authContext)
    
  return (
    <div className='profile' >
   <h1>Hello "{auth.accountUser}"</h1>
    </div>
  )
}

export default ProfilePage
