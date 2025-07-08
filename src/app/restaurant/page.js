'use client'
import Link from 'next/link';
import { useState } from "react";    
import RestaurantLogin from "../_components/restaurantLogin";
import RestaurantSignUp from "../_components/restaurantSignUp";
import RestaurantHeader from "../_components/RestaurantHeader";
import RestaurantFooter from "../_components/Footer";
import './style.css'
const Restaurant=()=>{
    const [login,setLogin]=useState(true)
return(
    <>
    <div className ="container"> 
        <RestaurantHeader/> 
    <h1>Restaurant Login/Signup page</h1>
    {
        login?<RestaurantLogin />: <RestaurantSignUp />
    }
    <div>
    <button className="button-link" onClick={() => setLogin(!login)}>
        {login?"do not have a account? SignUp":"Already have an account ? Login"}
        </button>
    </div>
     </div>
     <RestaurantFooter />
    </>
)
}

export default Restaurant;