import express from 'express';
import morgan from 'morgan';
import mongoose from 'mongoose';
import bodyParser from "body-parser";
import cors from 'cors';

import asthmarouter from './routes/asthmaroutes';
import copdrouter from './routes/copdroutes';

const app = express();

app.use(bodyParser.json());

mongoose.connect("mongodb://databaseUser:databaseUser@cluster0-shard-00-00-lrc8m.mongodb.net:27017,cluster0-shard-00-01-lrc8m.mongodb.net:27017,cluster0-shard-00-02-lrc8m.mongodb.net:27017/medical_app?ssl=true&replicaSet=Cluster0-shard-0&authSource=admin&retryWrites=true&w=majority", { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("Database Connected"))
    .catch((e) => console.log(e));

app.use(cors());

app.use(morgan('combined'));

app.use("/asthma", asthmarouter);

app.use("/copd", copdrouter);

app.get("/guds", (req, res) => {
    res.send("Server Accessible");
});

app.get("/empty", (req, res) => {
    const abcd = {
        _id : "String",
        name : "String",
        age : "Number",
        gender : "String",
        visit_date: "Date",
        symptoms: "Array",
        exposure: {
            host_factors: "Array",
            cig_packs: "Number",
            smoking_index: "Number",
            tobacco_smoke: "Array",
            occupation: "Array",
            pollution: "Array",
            history_infection: "Array",
            other_infection: "String"
        },
        pre_broncho:{
            fev1: "Number",
            fec: "Number",
            fev1_fevc: "Number",
            fef: "Number"
        },
        post_broncho:{
            fev1: "Number", 
            fec: "Number",
            fev1_fevc: "Number",
            fef: "Number"
        },
        spiro_grade: "String",
        spiro_grade_type: "String",
        severity_method: "String",
        cat_score: "Number",
        mmrc_score: "Number",
        one_or_more_exacerbations: "Boolean",
        one_or_more_hospitalizations: "Boolean",
        gold_grade: "String",
        wbc_count: "Number",
        x_ray_findings: "String",
        ecg: "String",
        echo_2D: "String",
        pasp: "String",
        other_investigations: "String",
        eos_count: "Number",
        init_treatment: "String",
        follow_up:{
            symptoms: "Array",
            eos_count: "Number",
            algo: "String",
            new_treatment: "String",
            additional_instr: "String",
            visit_date: "Date"
        }
    };

    res.send(abcd);
})

const server = app.listen(process.env.PORT || 3000, () => {
    const { address, port } = server.address();
    console.log(`Server started at http://${address}:${port}`);
});