import express, { Router } from 'express';

import { fetchPatients, addPatient, followupPatient, loginUser, registerUser, updatePatient } from "../controllers/asthmacontroller";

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

router.route("/updatePatient/:_id")
    .put(updatePatient);

export default router;