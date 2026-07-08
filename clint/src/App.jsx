import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import AllRooms from './pages/AllRooms'
import MyBookings from './components/MyBookings'
import HotelDetails from './components/HotelDetails'
import Register from './components/Register'
import Login from './components/Login'
import Dashboard from "./admin/pages/Dashboard";
import AddHotel from "./admin/pages/AddHotel";
import HotelList from "./admin/pages/HotelList";
import EditHotel from "./admin/pages/EditHotel";
import AdminLayout from "./admin/layout/AdminLayout";
import Experience from './pages/Experience'
import About from './pages/About'

function App() {
  const isAdminPath  = useLocation().pathname.includes("admin")
  return (
    <>
      <div>
        {!isAdminPath  && <Navbar />}
        <div className='min-h-[70vh]'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/hotels' element={<AllRooms />} />
            <Route path="/hotels/:id" element={<HotelDetails />} />
                  <Route path="/experience" element={<Experience />} />
                   <Route path="/about" element={<About />} />
            <Route
              path="/my-bookings"
              element={<MyBookings />}
            />
            <Route
              path="/register"
              element={<Register />}
            />
            <Route
              path="/login"
              element={<Login />}
            />
            {/* admin */}

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="add-hotel" element={<AddHotel />} />
              <Route path="hotels" element={<HotelList />} />
              <Route path="edit/:id" element={<EditHotel />} />
            </Route>
          </Routes>
        </div>
      </div>
    </>

  )
}

export default App
