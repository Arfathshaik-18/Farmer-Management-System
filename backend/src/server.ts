import "reflect-metadata";
import express from 'express';

import cors from "cors";

import AppDataSource from "./config/data-source.js";

import userRoutes from './routes/user.routes.js';
import farmerRoutes from './routes/farmer.routes.js';
import programRoutes from './routes/program.routes.js';
import programFarmerRoutes from './routes/programFarmer.routes.js'
import authRoutes from './routes/auth.routes.js';
import technicianRoutes from './routes/technician.routes.js';
import formTemplateRoutes from './routes/formTemplate.routes.js';
import formQuestionsRoutes from './routes/formQuestions.routes.js';
import questionOptionRoutes from './routes/questionOption.routes.js';
import enrollmentAnswersRoutes from './routes/enrollmentResponses.routes.js'

const app = express();

app.use(
  cors()
);

app.use(express.json());


app.use('/api',userRoutes);
app.use('/api',farmerRoutes);
app.use('/api',programRoutes);
app.use('/api',programFarmerRoutes);
app.use('/api',authRoutes);
app.use('/api',technicianRoutes);
app.use('/api',formTemplateRoutes);
app.use('/api',formQuestionsRoutes);
app.use('/api',questionOptionRoutes);
app.use('/api',enrollmentAnswersRoutes);

AppDataSource.initialize()
.then(() => {
  console.log("DB Connected!");

  app.get('/',(req,res) => {
    res.send("Backend Connected!");
  })

  app.get('/date',(req,res) => {
    const now = new Date();
    res.send(now);
  })

  app.listen(5000,() => {
    console.log("Server is running at 5000")
  })
})