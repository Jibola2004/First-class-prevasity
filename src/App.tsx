
import './App.css'
import { BrowserRouter as Router, Routes,Route } from 'react-router'
import Home from './pages/Home'
import Result from './features/Results/Result'
import { StudentResultProvider } from './context/StudentResultContext'
import ProtectedRoute from './hooks/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Goal from './pages/Goal'
import CourseDetails from './features/courses/CourseDetails'
import Courses from './pages/Courses'
function App() {
  

  return (
     <StudentResultProvider>
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />

      {/* 🔒 Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/courses" element={<Courses />}/>
          
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/goals" element={<Goal />} />
        <Route path="/results" element={<Result />} />
      </Route>
    </Routes>
  </Router>
</StudentResultProvider>

    
  )
}

export default App
