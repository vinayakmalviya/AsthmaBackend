import Patient from '../models/patient';

const fetchPatients = async (req, res) => {
    try {
        const patients = await Patient.find();
        res.send(patients);
    } catch(err) {
        console.log(err);
    }
}

const addPatient = async (req, res) => {
    try {
        const NewPatient = new Patient({ ...req.body });
        res.send(NewPatient.save());
    } catch(err) {
        console.log(err);
    }
}

export { fetchPatients, addPatient };