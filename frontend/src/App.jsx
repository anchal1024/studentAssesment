import { useState, useEffect } from 'react'
import axios from 'axios'
import AssessmentReport from './components/AssessmentReport'
import './App.css'

function App() {
  const [assessmentData, setAssessmentData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchAssessmentData()
  }, [])

  const fetchAssessmentData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:3001/api/assessment')
      setAssessmentData(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to load assessment data. Make sure the backend server is running.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading assessment report...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={fetchAssessmentData}>Retry</button>
      </div>
    )
  }

  return (
    <div className="App">
      {assessmentData && <AssessmentReport data={assessmentData} />}
    </div>
  )
}

export default App

