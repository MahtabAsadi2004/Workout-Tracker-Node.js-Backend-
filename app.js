import express from 'express'
import morgan from 'morgan';
import path from "path";
import { fileURLToPath } from "url";
import cors from 'cors';
import { catchError } from 'vanta-api';
import { exportValidationData } from './Middlewares/ExportValidation.js';
import userRouter from './Modules/User/User.js';
import authRouter from './Modules/Auth/Auth.js';
import exerciseRouter from './Modules/Exercise/Exercise.js';
import workoutRouter from './Modules/Workout/Workout.js';
import seedRouter from './Modules/seed/Seed.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);
app.use(express.json());
app.use(morgan("dev"));
app.use(cors())
app.use(exportValidationData)

app.use('/api/auth',authRouter)
app.use('/api/users',userRouter)
app.use('/api/exercises',exerciseRouter)
app.use('/api/workouts',workoutRouter)
app.use('/api/seed',seedRouter)

app.use((req,res,next)=>{
  return res.status(404).json({
    message:'Route Not found',
    success:false
  })
})

app.use(catchError)

export default app