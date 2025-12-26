import './DescriptiveFeedback.css'

const DescriptiveFeedback = ({ overallFeedback, skillFeedbacks, skills }) => {
  const skillNames = {
    pronunciation: 'Pronunciation',
    fluency: 'Fluency',
    vocabulary: 'Vocabulary',
    grammar: 'Grammar'
  }

  const getFeedbackLevel = (score) => {
    if (score >= 8) return 'excellent'
    if (score >= 6) return 'good'
    return 'needs-improvement'
  }

  return (
    <div className="descriptive-feedback">
      {/* Overall Feedback */}
      <div className={`feedback-card overall-feedback ${getFeedbackLevel(overallFeedback.level === 'Excellent' ? 8 : overallFeedback.level === 'Good' ? 6.5 : 5)}`}>
        <div className="feedback-header">
          <h3>Overall Performance</h3>
          <span className="feedback-badge">{overallFeedback.level}</span>
        </div>
        <p className="feedback-message">{overallFeedback.message}</p>
      </div>

      {/* Skill-specific Feedback */}
      <div className="skill-feedback-grid">
        <h3 className="section-subtitle">Skill-Specific Feedback</h3>
        {Object.entries(skills).map(([key, score]) => (
          <div key={key} className={`feedback-card skill-feedback-card ${getFeedbackLevel(score)}`}>
            <div className="feedback-header">
              <h4>{skillNames[key]}</h4>
              <span className="skill-score-badge">{score.toFixed(1)}/9</span>
            </div>
            <p className="feedback-message">{skillFeedbacks[key]}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DescriptiveFeedback

