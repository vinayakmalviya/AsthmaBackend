import express, { Router } from 'express';

import { loginUser, registerUser, addPatient, fetchPatients, searchPatient, updatePatient, updateUser } from "../controllers/copdcontroller";

const router = Router();

router.route("/getPatients")
    .get(fetchPatients);

router.route("/addPatient")
    .post(addPatient);

router.route("/searchPatient")
    .post(searchPatient);

router.route("/updatePatient/:_id")
    .put(updatePatient);

router.route("/loginUser")
    .post(loginUser);

router.route("/registerUser")
    .post(registerUser);

router.route("/updateUser/:_id")
    .put(updateUser);

export default router;