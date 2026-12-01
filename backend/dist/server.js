import "reflect-metadata";
import express from 'express';
import AppDataSource from "./config/data-source.js";
const app = express();
AppDataSource.initialize()
    .then(() => {
    console.log("DB Connected!");
    app.get('/', (req, res) => {
        res.send("Backend Connected!");
    });
    app.get('/date', (req, res) => {
        const now = new Date();
        res.send(now);
    });
    app.listen(5000, () => {
        console.log("Server is running at 5000");
    });
});
