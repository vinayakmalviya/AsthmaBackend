import express, { Router } from "express";

import { loginUser, registerUser, updateUser, addPatient, fetchPatients, updatePatient, searchPatient } from "../controllers/pneumoniacontr";

const router = Router();

router.route("/loginUser")
    .post(loginUser);

router.route("/registerUser")
    .post(registerUser);

router.route("/updateUser/:_id")
    .put(updateUser);

router.route("/addPatient")
    .post(addPatient)

router.route("/fetchPatients")
    .get(fetchPatients)

router.route("/searchPatient")
    .post(searchPatient)

router.route("/updatePatient/:_id")
    .put(updatePatient)

export default router;