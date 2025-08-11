const express = require('express');
const cors = require('cors');
 
const app = express();
app.use(cors());
app.use(express.json());
 
let formData = null;
 
// Save form data
app.post('/api/submit', (req, res) => {
  formData = req.body;
  res.json({ message: 'Form submitted successfully', data: formData });
});
 
// Retrieve form data
app.get('/api/data', (req, res) => {
  res.json(formData || {});
});
 
app.listen(5000, () => console.log('✅ Backend running on http://localhost:5000'));