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

mongoose.connect("mongodb://databaseUser:databaseUser@cluster0-shard-00-00-lrc8m.mongodb.net:27017,cluster0-shard-00-01-lrc8m.mongodb.net:27017,cluster0-shard-00-02-lrc8m.mongodb.net:27017/medical_app?ssl=true&replicaSet=Cluster0-shard-0&authSource=admin&retryWrites=true&w=majority", { useNewUrlParser: true, useUnifiedTopology: true })
// mongoose.connect("mongodb://localhost:27017", { useNewUrlParser: true, useUnifiedTopology: true })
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