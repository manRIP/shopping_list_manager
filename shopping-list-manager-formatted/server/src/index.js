import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import listRoutes from './routes/lists.js';
import historyRoutes from './routes/history.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (_,res)=>res.json({ok:true}));
app.use('/api/auth', authRoutes);
app.use('/api/lists', listRoutes);
app.use('/api/history', historyRoutes);
const port=process.env.PORT||5000;
mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/shopping_list_manager')
 .then(()=>app.listen(port,()=>console.log(`Server running on http://localhost:${port}`)))
 .catch(err=>{console.error('MongoDB connection failed:',err.message);process.exit(1)});
