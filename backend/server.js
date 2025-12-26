import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Sample student assessment data
const studentAssessment = {
  studentId: "STU-2024-0847",
  studentName: "Emma Rodriguez",
  grade: "Grade 10",
  overallScore: 7.9,
  skills: {
    pronunciation: 7.5,
    fluency: 6.5,
    vocabulary: 7.0,
    grammar: 7.0
  },
  testDate: "2024-03-15",
  assessmentCount: 24,
  completionRate: 96
};

// API endpoint to get assessment data
app.get('/api/assessment/:studentId', (req, res) => {
  const { studentId } = req.params;
  
  // For this prototype, return the same data for any studentId
  // In production, this would query a database
  res.json({
    ...studentAssessment,
    studentId: studentId
  });
});

// Default endpoint
app.get('/api/assessment', (req, res) => {
  res.json(studentAssessment);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

