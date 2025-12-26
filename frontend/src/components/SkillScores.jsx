import './SkillScores.css'

const SkillScores = ({ skills, feedbacks }) => {
  const skillNames = {
    pronunciation: 'Pronunciation',
    fluency: 'Fluency',
    vocabulary: 'Vocabulary',
    grammar: 'Grammar'
  }

  const getScoreColor = (score) => {
    if (score >= 8) return '#4caf50'
    if (score >= 6) return '#ff9800'
    return '#f44336'
  }

  return (
    <div className="skill-scores">
      {Object.entries(skills).map(([key, score]) => (
        <div key={key} className="skill-item">
          <div className="skill-header">
            <h3 className="skill-name">{skillNames[key]}</h3>
            <div className="skill-score-value" style={{ color: getScoreColor(score) }}>
              {score.toFixed(1)} / 9
            </div>
          </div>
          <div className="skill-bar-container">
            <div className="skill-bar">
              <div 
                className="skill-bar-fill" 
                style={{ 
                  width: `${(score / 9) * 100}%`,
                  backgroundColor: getScoreColor(score)
                }}
              ></div>
            </div>
          </div>
          <p className="skill-feedback">{feedbacks[key]}</p>
        </div>
      ))}
    </div>
  )
}

export default SkillScores

