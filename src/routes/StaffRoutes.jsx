import React from 'react'
import { Route, Routes } from 'react-router-dom'
import UploadForm from '../staff/pages/uploadForm/UploadForm'

const StaffRoutes = () => {
  return (
    
    <Routes>
        <Route path='' element={<UploadForm/>} />
    </Routes>
  )
}

export default StaffRoutes