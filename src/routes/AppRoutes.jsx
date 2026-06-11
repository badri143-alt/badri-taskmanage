import {Routes, Route, Navigate} from 'react-router-dom'

import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import TaskDetails from '../pages/TaskDetails'
import NotFound from '../pages/NotFound'


import ProtectedRoute from '../components/ProtectedRoute'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/login" />} />

    <Route path="/login" element={<Login />} />

    <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

    <Route
      path="/task/:id"
      element={
        <ProtectedRoute>
          <TaskDetails />
        </ProtectedRoute>
      }
    />


    <Route path="*" element={<NotFound />} />
  </Routes>
)

export default AppRoutes