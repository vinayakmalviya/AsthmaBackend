import express, { Router } from 'express';

import { fetchPatients, addPatient, followupPatient } from "../controllers/asthmacontroller";

const router = Router();

router.route("/getPatients")
    .get(fetchPatients);

router.route("/addPatient")
    .post(addPatient);

router.route("/searchPatient")
    .post(followupPatient);

export default router;