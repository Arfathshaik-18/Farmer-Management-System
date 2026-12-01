import "reflect-metadata";
import "dotenv/config";

import { DataSource } from "typeorm"

import { User } from "../entity/User.js";
import { Farmer } from "../entity/Farmer.js";
import { Program } from "../entity/Program.js";
import { ProgramFarmer } from "../entity/ProgramFarmer.js";
import { Technician } from "../entity/Technician.js";
import { FormTemplate } from "../entity/FormTemplate.js";
import { FormQuestion } from "../entity/FormQuestion.js";
import { QuestionOption } from "../entity/QuestionOption.js";
import { EnrollmentAnswer } from "../entity/EnrollmentAnswer.js";

const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USERNAME || "postgres",
    password: process.env.DB_PASSWORD || "root123",
    database: process.env.DB_NAME || "questionnaire_management",
    logging: true,
    synchronize: true,
    entities: [User, Farmer, Program, ProgramFarmer, Technician, FormTemplate, FormQuestion, QuestionOption, EnrollmentAnswer],
    migrations: []
})

export default AppDataSource;