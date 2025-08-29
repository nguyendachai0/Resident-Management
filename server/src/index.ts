// src/index.ts
import express from 'express';
import cors from 'cors';


const app = express();
app.use(cors()); // Allow requests from your frontend
app.use(express.json()); // To parse JSON bodies



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));