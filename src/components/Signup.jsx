import React, { useState } from 'react'
import { signup } from '../Redpluse';

const Signup = () => {
    let [formDATA, setFormDATA] = useState({
        name: "",
        email: "",
        password: "",
        blood_type: "",
        phone: "",
        role: ""
    })

    const handlechange = (e) => {
        let{name,value} = e.target;
        setFormDATA({...formDATA,[name]:value})
    }

    const handlesubmit = (e) => {
        e.preventDefault();
      signup(formDATA).then((res)=>console.log("Signup successful",res))
      .catch((err)=>console.log("Error during signup:",err))
    }


  return (
    <div>
      <form onSubmit={handlesubmit}>
          Enter Name : <input type="text" name="name" value={formDATA.name} onChange={handlechange} /> <br />
          Enter Email : <input type="email" name="email" value={formDATA.email} onChange={handlechange} /> <br />
          Enter password : <input type="password" name="password" value={formDATA.password} onChange={handlechange} /> <br />
          Enter bloodtype : <input type="text" name="bloodtype" value={formDATA.bloodtype} onChange={handlechange} /> <br />
          Enter phone : <input type="text" name="phone" value={formDATA.phone} onChange={handlechange} /> <br />
          Enter role : <input type="text" name="role" value={formDATA.role} onChange={handlechange} />
            <input type="submit" value="Signup" />
      </form>
    </div>
  )
}


export default Signup
