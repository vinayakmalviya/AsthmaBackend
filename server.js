import express from 'express';
import morgan from 'morgan';
import mongoose from 'mongoose';
import bodyParser from "body-parser";
import cors from 'cors';

import router from './routes/asthmaroutes';

const app = express();

app.use(bodyParser.json());

mongoose.connect("mongodb://localhost/asthma", { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("Database Connected"))
    .catch((e) => console.log(e));

app.use(cors());

app.use(morgan('combined'));

app.use("/api", router);

const server = app.listen(3000, () => {
    const { address, port } = server.address();
    console.log(`Server started at http://${address}:${port}`);
});