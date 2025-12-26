import './OverallScore.css'

const OverallScore = ({ score }) => {
  const percentage = (score / 9) * 100

  return (
    <div className="overall-score">
      <div className="score-display">
        <div className="score-circle">
          <div className="score-value">
            <span className="current-score">{score.toFixed(1)}</span>
            <span className="max-score">/ 9</span>
          </div>
          <div className="score-label">Overall Score</div>
        </div>
      </div>
      <div className="score-bar-container">
        <div className="score-bar">
          <div 
            className="score-bar-fill" 
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <div className="score-percentage">{percentage.toFixed(1)}%</div>
      </div>
    </div>
  )
}

export default OverallScore

