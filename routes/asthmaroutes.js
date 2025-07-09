import express, { Router } from 'express';

import { fetchPatients, addPatient, searchPatient, loginUser, registerUser, updatePatient, updateUser } from "../controllers/asthmacontroller";

const router = Router();

router.route("/loginUser")
    .post(loginUser);

router.route("/registerUser")
    .post(registerUser);

router.route("/updateUser/:_id")
    .put(updateUser);

router.route("/getPatients")
    .get(fetchPatients);

router.route("/addPatient")
    .post(addPatient);

router.route("/searchPatient")
    .post(searchPatient);

router.route("/updatePatient/:_id")
    .put(updatePatient);

export default router;