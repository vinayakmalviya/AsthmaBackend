import express, { Router } from 'express';

import { loginUser, registerUser, addPatient, fetchPatients, searchPatient } from "../controllers/copdcontroller";

const router = Router();

router.route("/getPatients")
    .get(fetchPatients);

router.route("/addPatient")
    .post(addPatient);

router.route("/searchPatient")
    .post(searchPatient);

router.route("/loginUser")
    .post(loginUser);

router.route("/registerUser")
    .post(registerUser);

export default router;