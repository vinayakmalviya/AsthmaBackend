import express from 'express';
import morgan from 'morgan';
import mongoose from 'mongoose';
import bodyParser from "body-parser";
import cors from 'cors';

import asthmarouter from './routes/asthmaroutes';
import copdrouter from './routes/copdroutes';
import pneumoniarouter from './routes/pneumoniaroutes';

const app = express();

app.use(bodyParser.json());

mongoose.connect("mongodb://localhost:27017", { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("Database Connected"))
    .catch((e) => console.log(e));

app.use(cors());

app.use(morgan('combined'));

app.use("/asthma", asthmarouter);

app.use("/copd", copdrouter);

app.use("/pneumonia", pneumoniarouter);

app.get("/guds", (req, res) => {
    res.send("Server Accessible");
});

const server = app.listen(process.env.PORT || 3000, () => {
    const { address, port } = server.address();
    console.log(`Server started at http://${address}:${port}`);
});
