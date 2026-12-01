import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { User } from "../entity/User.js";
const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USERNAME || "postgres",
    password: process.env.DB_PASSWORD || "root123",
    database: process.env.DB_NAME || "questionnaire_management",
    logging: true,
    synchronize: true,
    entities: [User],
    migrations: []
});
export default AppDataSource;
