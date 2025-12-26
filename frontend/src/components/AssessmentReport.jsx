import { useMemo } from 'react'
import OverallScore from './OverallScore'
import SkillScores from './SkillScores'
import ScoreChart from './ScoreChart'
import DescriptiveFeedback from './DescriptiveFeedback'
import './AssessmentReport.css'

const AssessmentReport = ({ data }) => {
  const { overallScore, skills } = data

  // Calculate feedback for overall score
  const getOverallFeedback = (score) => {
    if (score >= 8) {
      return {
        level: "Excellent",
        message: "Excellent performance with strong control across all speaking skills. You demonstrate advanced proficiency with minimal errors."
      }
    } else if (score >= 6) {
      return {
        level: "Good",
        message: "Good performance with minor inaccuracies. You show solid command of the language with room for improvement in specific areas."
      }
    } else {
      return {
        level: "Needs Improvement",
        message: "Needs improvement. Focus on practicing fundamental speaking skills to enhance your overall performance."
      }
    }
  }

  const overallFeedback = useMemo(() => getOverallFeedback(overallScore), [overallScore])

  // Get feedback for each skill
  const getSkillFeedback = (skillName, score) => {
    if (score >= 8) {
      return `Excellent ${skillName.toLowerCase()} with strong control and natural expression.`
    } else if (score >= 6) {
      return `Good ${skillName.toLowerCase()} with minor areas for improvement.`
    } else {
      return `${skillName} needs improvement. Focus on practicing this area.`
    }
  }

  const skillFeedbacks = useMemo(() => {
    return {
      pronunciation: getSkillFeedback("Pronunciation", skills.pronunciation),
      fluency: getSkillFeedback("Fluency", skills.fluency),
      vocabulary: getSkillFeedback("Vocabulary", skills.vocabulary),
      grammar: getSkillFeedback("Grammar", skills.grammar)
    }
  }, [skills])

  const formattedDate = new Date(data.testDate).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })

  return (
    <div className="assessment-report">
      <div className="report-header">
        <div className="profile-card">
          <div className="profile-left">
            <div className="profile-picture-container">
              <div className="profile-picture">
                <div className="profile-avatar">
                  {data.studentName ? data.studentName.split(' ').map(n => n[0]).join('') : 'S'}
                </div>
              </div>
              <div className="verified-badge">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 0L10.163 5.56178L16 6.24621L12 10.0582L12.9443 16L8 13.3028L3.05569 16L4 10.0582L0 6.24621L5.83696 5.56178L8 0Z" fill="white"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="profile-right">
            <h1 className="student-name">{data.studentName || 'Student'}</h1>
            
            <div className="student-details">
              <div className="detail-item">
                <svg className="detail-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>{data.studentId || 'STU-0000'}</span>
              </div>
              
              <div className="detail-item">
                <svg className="detail-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
                <span>{data.grade || 'N/A'}</span>
              </div>
              
              <div className="detail-item">
                <svg className="detail-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span>{formattedDate}</span>
              </div>
            </div>
            
            <div className="profile-metrics">
              <div className="metric-pill metric-assessments">
                <span className="metric-value">{data.assessmentCount || 0}</span>
                <span className="metric-label">Assessments</span>
              </div>
              
              <div className="metric-pill metric-average">
                <span className="metric-value">{overallScore.toFixed(1)}/9</span>
                <span className="metric-label">Average</span>
              </div>
              
              <div className="metric-pill metric-completion">
                <span className="metric-value">{data.completionRate || 0}%</span>
                <span className="metric-label">Completion</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="report-content">
        {/* Overall Score Section */}
        <section className="overall-score-section">
          <OverallScore score={overallScore} />
        </section>

        {/* Skill Scores Section */}
        <section className="skill-scores-section">
          <h2>Summary of Scores</h2>
          <SkillScores skills={skills} feedbacks={skillFeedbacks} />
        </section>

        {/* Chart Section */}
        <section className="chart-section">
          <h2>Score Visualization</h2>
          <ScoreChart overallScore={overallScore} skills={skills} />
        </section>

        {/* Descriptive Feedback Section */}
        <section className="feedback-section">
          <h2>Descriptive Feedback</h2>
          <DescriptiveFeedback 
            overallFeedback={overallFeedback}
            skillFeedbacks={skillFeedbacks}
            skills={skills}
          />
        </section>
      </div>
    </div>
  )
}

export default AssessmentReport

