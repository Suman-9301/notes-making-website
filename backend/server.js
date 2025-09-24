const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const axios = require('axios');

//middleware
app.use(bodyParser.json());
app.use(express.json());

//Allow frontend (http://localhost:3000) to call backend
app.use(cors());

require('dotenv').config();
const port = process.env.PORT || 5000;
const db = require("./database/db");

const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);  


//Summarize Notes
app.post('/summarize', async (req, res) => {
  const { notes } = req.body;

  if (!notes || notes.trim() === "") {
    return res.status(400).json({ error: "No notes provided" });
  }

  try {
    // Sending the notes to the Python server for summarization
    const response = await axios.post('http://localhost:5001/api/summarize', { text : notes });

    // Return the summarized text to the React frontend
    return res.json({ summary: response.data.summary });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ error: 'Failed to summarize text' });
  }
});


app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});


