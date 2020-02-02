import express, { Router } from 'express';

import { fetchPatients, addPatient } from "../controllers/asthmacontroller";

const router = Router();

router.route("/getPatients")
    .get(fetchPatients);

router.route("/addPatient")
    .post(addPatient);

export default router;