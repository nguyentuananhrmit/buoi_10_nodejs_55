import express from 'express'
import rootRouter from './src/routers/root.router.js';

const app = express()
app.use(express.json());
app.use("/", rootRouter)

app.listen("3060", () => {
    console.log("server is running on 3060");

});
