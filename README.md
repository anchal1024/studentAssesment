# Student Speaking Assessment Report Page

A clean and modern web application for displaying student speaking assessment results, similar to platforms like SpeechAce and IELTS score reports.

## Features

- **Overall Score Display**: Shows the overall score out of 9 with a visual circular indicator and progress bar
- **Skill-wise Scores**: Displays scores for Pronunciation, Fluency, Vocabulary, and Grammar with progress bars
- **Graphical Visualization**: Interactive radar chart using Chart.js to visualize skill performance
- **Descriptive Feedback**: Dynamic feedback based on score ranges:
  - Score ≥ 8: "Excellent performance with strong control"
  - Score 6-7: "Good performance with minor inaccuracies"
  - Score < 6: "Needs improvement"
- **Modern UI**: Clean, responsive design with gradient backgrounds and smooth animations

## Tech Stack

- **Frontend**: React 18 with Vite
- **Backend**: Express.js (Node.js)
- **Charts**: Chart.js with react-chartjs-2
- **Styling**: CSS3 with modern design patterns

## Project Structure

```
student-speaking-assessment/
├── backend/
│   ├── server.js          # Express API server
│   └── package.json        # Backend dependencies
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json        # Frontend dependencies
└── package.json            # Root package.json with scripts
```

## Installation

1. **Install all dependencies**:
   ```bash
   npm run install-all
   ```

   Or install manually:
   ```bash
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   ```

## How to Run the Project

### Quick Start (Recommended)

To start both the frontend and backend servers simultaneously:

```bash
npm run dev
```

This command will:
- Start the backend Express server on port 3001
- Start the frontend Vite development server on port 3000
- Run both servers concurrently in a single terminal

### Running Servers Separately

If you prefer to run the servers in separate terminals:

**Terminal 1 - Backend Server:**
```bash
npm run server
```
This starts the Express API server at `http://localhost:3001`

**Terminal 2 - Frontend Server:**
```bash
npm run client
```
This starts the Vite dev server at `http://localhost:3000`

### Access the Application

Once both servers are running:
- **Frontend Application**: Open your browser and navigate to `http://localhost:3000`
- **Backend API**: The API is available at `http://localhost:3001`

**Note**: Make sure both servers are running before accessing the frontend, as the application fetches data from the backend API on load.

## Where the Scores are Stored

Assessment scores are currently stored in the backend server as a JavaScript object in `backend/server.js`. 

### Storage Location

The scores are defined in the `studentAssessment` constant object:

```javascript
// Location: backend/server.js (lines 11-22)
const studentAssessment = {
  studentId: "STU001",
  studentName: "John Doe",
  overallScore: 7,
  skills: {
    pronunciation: 7.5,
    fluency: 6.5,
    vocabulary: 7.0,
    grammar: 7.0
  },
  testDate: "2024-01-15"
};
```

### Data Structure

- **Overall Score**: A numeric value representing the overall assessment score (scale: 0-9)
- **Individual Skills**: An object containing scores for each skill area (scale: 0-9):
  - `pronunciation`: Score for pronunciation skills
  - `fluency`: Score for fluency skills
  - `vocabulary`: Score for vocabulary skills
  - `grammar`: Score for grammar skills
- **Student Information**: Student ID, name, and test date

### Modifying Scores

To test different score scenarios, edit the `studentAssessment` object in `backend/server.js`:

```javascript
const studentAssessment = {
  studentId: "STU001",
  studentName: "Jane Smith",
  overallScore: 8.5,  // Change overall score here
  skills: {
    pronunciation: 8.0,  // Modify individual skill scores
    fluency: 8.5,
    vocabulary: 9.0,
    grammar: 8.5
  },
  testDate: "2024-01-15"
};
```

**Note**: In a production environment, this data would typically be stored in a database (e.g., PostgreSQL, MongoDB) rather than hardcoded in the server file.

## API Endpoints

- `GET /api/assessment` - Returns the student assessment data
- `GET /api/assessment/:studentId` - Returns assessment data for a specific student (currently returns the same data for any studentId)

## Sample Data

The backend includes sample assessment data with:
- Overall Score: 7.0
- Pronunciation: 7.5
- Fluency: 6.5
- Vocabulary: 7.0
- Grammar: 7.0

You can modify the data in `backend/server.js` to test different score scenarios.

## How Feedback Logic Works

The feedback system automatically generates descriptive feedback based on score ranges. The logic is implemented in the `AssessmentReport` component (`frontend/src/components/AssessmentReport.jsx`).

### Overall Score Feedback

The `getOverallFeedback()` function (lines 12-29) categorizes the overall score into three levels:

1. **Excellent (Score ≥ 8)**
   - **Level**: "Excellent"
   - **Message**: "Excellent performance with strong control across all speaking skills. You demonstrate advanced proficiency with minimal errors."
   - **Visual Indicator**: Green color (#4caf50)

2. **Good (Score 6-7.99)**
   - **Level**: "Good"
   - **Message**: "Good performance with minor inaccuracies. You show solid command of the language with room for improvement in specific areas."
   - **Visual Indicator**: Orange color (#ff9800)

3. **Needs Improvement (Score < 6)**
   - **Level**: "Needs Improvement"
   - **Message**: "Needs improvement. Focus on practicing fundamental speaking skills to enhance your overall performance."
   - **Visual Indicator**: Red color (#f44336)

### Skill-Specific Feedback

The `getSkillFeedback()` function (lines 34-42) generates feedback for each individual skill (Pronunciation, Fluency, Vocabulary, Grammar):

1. **Excellent (Score ≥ 8)**
   - **Feedback**: "Excellent [skill name] with strong control and natural expression."
   - Example: "Excellent pronunciation with strong control and natural expression."

2. **Good (Score 6-7.99)**
   - **Feedback**: "Good [skill name] with minor areas for improvement."
   - Example: "Good fluency with minor areas for improvement."

3. **Needs Improvement (Score < 6)**
   - **Feedback**: "[Skill name] needs improvement. Focus on practicing this area."
   - Example: "Grammar needs improvement. Focus on practicing this area."

### Implementation Details

- **Memoization**: Both feedback calculations use React's `useMemo` hook to optimize performance and prevent unnecessary recalculations
- **Dynamic Rendering**: Feedback is calculated when the component receives assessment data
- **Visual Consistency**: Color coding matches across all components:
  - Score bars use the same color scheme
  - Feedback cards have colored left borders matching the performance level
  - Badges and indicators maintain visual consistency

### Code Location

The feedback logic can be found in:
- **File**: `frontend/src/components/AssessmentReport.jsx`
- **Functions**:
  - `getOverallFeedback(score)` - Lines 12-29
  - `getSkillFeedback(skillName, score)` - Lines 34-42

## Features Implementation

### Score Ranges and Visual Indicators

The application automatically generates feedback and visual indicators based on score ranges:
- **Excellent (≥8)**: Green indicators (#4caf50), positive feedback
- **Good (6-7.99)**: Orange indicators (#ff9800), constructive feedback
- **Needs Improvement (<6)**: Red indicators (#f44336), improvement-focused feedback

### Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## Customization

To modify the assessment data, edit `backend/server.js`:

```javascript
const studentAssessment = {
  studentId: "STU001",
  studentName: "John Doe",
  overallScore: 7,
  skills: {
    pronunciation: 7.5,
    fluency: 6.5,
    vocabulary: 7.0,
    grammar: 7.0
  },
  testDate: "2024-01-15"
};
```

## Development

- Frontend runs on Vite dev server with hot module replacement
- Backend runs on Express with CORS enabled for development
- All components are modular and reusable

## License

This is a prototype project for assessment purposes.

