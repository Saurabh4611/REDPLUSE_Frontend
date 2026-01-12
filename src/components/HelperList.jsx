import React, { use, useEffect, useState } from 'react'
import { deletehelper, getallhelpers } from '../Redpluse';

const HelperList = () => {

    let [helpers,sethelpers] = useState([]);

    useEffect(() => {
        loadhelpers()
    },[])

    const loadhelpers = () => 
    {
        getallhelpers().then((res)=> {
            console.log("Data recived",res.data);
            sethelpers(res.data);
        })
    };

    const handledelete = (id) => {
        deletehelper(id).then((res) =>{
            loadhelpers()
            alert("Helper deleted successfully");
        })
        .catch((err) => {
           alert("Error deleting helper:", err);
        });
    }

    
  return (
    <div>
      <table className='HelperList' >
      <thead className='Helperhead'>
        <tr>
            
          <th>ID</th>
          <th>Helper name </th>
          <th>Email </th>
          <th>Role </th>
          <th>Contact </th>
          <th>Bloodtype </th>
          <th>Actions </th>
        </tr>
      </thead>
      <tbody className='Helperbody'>
        {
          helpers.map((helper) => (
            <tr key={helper.id}>
                <td>{helper.id}</td>
                <td>{helper.name}</td>
                <td>{helper.email}</td>
                <td>{helper.role}</td>
                <td>{helper.phone}</td>
                <td>{helper.bloodType}</td>
                <td>
                    <button className='helperdelete'onClick={() => handledelete(helper.id)}>Delete</button>
                </td>
            </tr>
          ))
        }
      </tbody>
      
      
      </table>
    </div>
  )
}

export default HelperList
