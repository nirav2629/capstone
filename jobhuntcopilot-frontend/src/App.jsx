import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JobDetails from './pages/JobDetails';
import JobListing from './pages/JobListing';
import './App.css'

function App() {

  return (
     <Router>
      <Routes>
        <Route path="/Jobs" element={<JobListing />} />
        <Route path="/JobDetails/:id" element={<JobDetails />} />
      </Routes>
    </Router>

  )
}

export default App
