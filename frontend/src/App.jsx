import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'


export default function App(){
const navigate = useNavigate();
const token = localStorage.getItem('token');


const logout = () => { localStorage.removeItem('token'); navigate('/login'); }


return (
<div className="container">
<div className="header">
<h2>Health Tracker</h2>
<div className="flex">
{!token && <Link to="/login">Login</Link>}
{!token && <Link to="/register">Register</Link>}
{token && <button onClick={logout}>Logout</button>}
</div>
</div>


<Routes>
<Route path="/login" element={<Login/>} />
<Route path="/register" element={<Register/>} />
<Route path="/" element={ token ? <Dashboard/> : <Login/> } />
</Routes>
</div>
)
}