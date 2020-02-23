import express, { Router } from 'express';

import { fetchPatients, addPatient, followupPatient, loginUser, registerUser } from "../controllers/asthmacontroller";

const router = Router();

router.route("/getPatients")
    .get(fetchPatients);

router.route("/addPatient")
    .post(addPatient);

router.route("/searchPatient")
    .post(followupPatient);

router.route("/loginUser")
    .post(loginUser);

router.route("/registerUser")
    .post(registerUser);

export default router;