import { Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js'
import './ScoreChart.css'

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

const ScoreChart = ({ overallScore, skills }) => {
  const data = {
    labels: ['Pronunciation', 'Fluency', 'Vocabulary', 'Grammar'],
    datasets: [
      {
        label: 'Skill Scores',
        data: [
          skills.pronunciation,
          skills.fluency,
          skills.vocabulary,
          skills.grammar
        ],
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 3,
        pointBackgroundColor: 'rgba(102, 126, 234, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(102, 126, 234, 1)',
        pointRadius: 5,
        pointHoverRadius: 7
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 1.2,
    scales: {
      r: {
        beginAtZero: true,
        max: 9,
        ticks: {
          stepSize: 1,
          font: {
            size: 12
          }
        },
        pointLabels: {
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.parsed.r.toFixed(1)} / 9`
          }
        }
      }
    }
  }

  return (
    <div className="score-chart-container">
      <div className="chart-wrapper">
        <Radar data={data} options={options} />
      </div>
      <div className="chart-info">
        <p>This radar chart shows your performance across all four speaking skills. The closer to the edge (9.0), the better your performance in that area.</p>
      </div>
    </div>
  )
}

export default ScoreChart

