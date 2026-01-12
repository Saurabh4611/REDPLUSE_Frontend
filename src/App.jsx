
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import AdminDashboard from './components/AdminDashboard'
import HelperList from './components/HelperList'

function App() {
  

  return (
    <>
     
     <div>
      <Navbar/>
      <Routes>
        <Route  path="/Home" element={<Home/>} ></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/signup" element={<Signup/>}></Route>
        <Route path="/adminDashboard" element={<AdminDashboard/>}></Route>
        <Route path="/helperList" element={<HelperList/>}></Route>
        
       
      </Routes>
      </div>
    </>
  )
}

export default App
