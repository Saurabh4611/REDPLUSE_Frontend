import React, { useState } from 'react'
import { signup } from '../Redpluse';

const Signup = () => {
    let [formDATA, setFormDATA] = useState({
        name: "",
        email: "",
        password: "",
        bloodType: "",
        phone: "",
        role: ""
    })

    const handlechange = (e) => {
        let{name,value} = e.target;
        setFormDATA({...formDATA,[name]:value})
       
    } 

    const handlesubmit = (e) => {
        e.preventDefault();
      signup(formDATA).then((res)=>
        {console.log("Signup successful",res)
        alert("Signup successful")
        })
     
    
      .catch((err)=>console.log("Error during signup:",err))
    }


  return (
    <div className='form-box'>
      <form onSubmit={handlesubmit}>
        <div className='signup-form'>
          Enter Name : <input type="text" name="name" value={formDATA.name} onChange={handlechange} /> <br />
          Enter Email : <input type="email" name="email" value={formDATA.email} onChange={handlechange} /> <br />
          Enter password : <input type="password" name="password" value={formDATA.password} onChange={handlechange} /> <br />
         
         
         
          <label>Select Bloodtype</label>
          <select value={formDATA.bloodType} onChange={handlechange} name="bloodType">
            <option value="">--Select Bloodtype--</option>
            <option value="A+">A+</option>
            <option value="B+">B+</option>
            <option value="AB+">AB+</option>
            <option value="O+">O+</option>
            <option value="A-">A-</option>
            <option value="B-">B-</option>
            <option value="AB-">AB-</option>
            <option value="O-">O-</option>
            
          </select>
          Enter phone : <input type="text" name="phone" value={formDATA.phone} onChange={handlechange} /> <br />
         
         
         
         
          <label>Select Role</label>
          <select value={formDATA.role} onChange={handlechange} name="role">
            <option value="">--Select Role--</option>
            <option value="helper">Helper</option>
            <option value="admin">Admin</option>
            <option value="Patient">Patient</option>
            
          </select>
          </div>
          <div className='submit-button'>
            <button type="submit">Submit</button></div>
      </form>
      </div>
    
  )
}


export default Signup
