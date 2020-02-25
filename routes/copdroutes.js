import express, { Router } from 'express';

import { loginUser, registerUser } from "../controllers/copdcontroller";

const router = Router();

/* router.route("/getPatients")
    .get(fetchPatients);

router.route("/addPatient")
    .post(addPatient);

router.route("/searchPatient")
    .post(followupPatient); */

router.route("/loginUser")
    .post(loginUser);

router.route("/registerUser")
    .post(registerUser);

export default router;