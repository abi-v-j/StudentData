import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AdminRoutes from './AdminRoutes'
import StaffRoutes from './StaffRoutes'

const MainRoutes = () => {
  return (
   
    <Routes>
        <Route path='*' element={<AdminRoutes/>} />
        <Route path='staff/*' element={<StaffRoutes/>} />
    </Routes>
  )
}

export default MainRoutes