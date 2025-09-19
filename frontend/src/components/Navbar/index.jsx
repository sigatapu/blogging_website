import React,{useContext} from 'react'
import './index.css'
import { Link } from 'react-router-dom'
import { authContext } from '../../context/context'
import { CgProfile } from "react-icons/cg";


const Navbar = () => {
  const auth = useContext(authContext)
 
  if(auth.login){
    return(
     <nav>
      <h1><Link to="/" className="logo">Blog</Link></h1>
       <div className='create-post-container' >
         <Link to = '/createPostPage' className='create-post' >+</Link>
         <Link to ='/profilePage' ><img src="https://cdn-icons-png.flaticon.com/512/6522/6522516.png" alt="profile" height="40px" width="40px"/></Link>

        <button className="form-button" onClick={()=>auth.setLogin(false)} >Logout</button>
       </div>
     </nav>
    )
  }
 

  return (
    <nav>
      <h1><Link to="/" className="logo">Blog</Link></h1>
      <div>
        <Link to="/login" className='button' >Login</Link>
        <Link to="/register" className='button' >Register</Link>
        </div>
    </nav>
  )
}

export default Navbar
