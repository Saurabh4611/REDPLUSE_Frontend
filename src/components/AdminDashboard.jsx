import React from 'react'
import HelperList from './HelperList'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {
  return (
    <div className='Admin'>
      <h1 > Welcome to Admin Dashboard</h1>
      <p>Manage users, view reports, and oversee platform activities here.</p>

      <Link to="/helperlist" >Helper List</Link>

    </div>
  )
}

export default AdminDashboard
