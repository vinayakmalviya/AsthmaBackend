import Patient from '../models/asthmapatient';
import User from '../models/asthmauser';

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if(!user) return res.send({ type: "error", heading: "Error", _error: "Invalid Login Credentials"});

        if(!user.comparePassword(password)) return res.send({ type: "error", heading: "Error", _error: "Incorrect Password" });

        res.send(user);
    } catch(err) {
        console.log(err);
    }
}

const registerUser = async (req, res) => {
    try {
        const { email } = req.body;

        const users = await User.findOne({ email });

        var id;
        
        if(users) return res.send({ type: "error", heading: "Error", _error: "An account has already been made using the entered Email ID" });

        const NewUser = new User({ ...req.body });
        
        NewUser.save((err, usr) => {
            if(err){
                return res.send({ type: "error", heading: "Server Error", _error: "Please try again later" });
            } else {
                return res.send({ userID: usr._id });
            }
        });
    } catch(err) {
        console.log(err);
    }
}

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

        NewPatient.save((err, newP) => {
            if(err) {
                console.log(err);
                return res.send({ type: "error", heading: "Server Error", _error: "Please try again later" });
            } else {
                return res.send({ _id: newP._id });
            }
        });
    } catch(err) {
        console.log(err);
    }
}

const followupPatient = async (req, res) => {
    try {
        const followup = await Patient.findOne({ ...req.body });

        if(!followup) return res.send({ type: "error", heading: "Error", _error: "Patient Not Found" });

        res.send(followup);
    } catch(err) {
        console.log(err);
    }
}

const updatePatient = async (req, res) => {
    try {
        const { _id } = req.params;
        const patientData = req.body;

        const updatedPatient = await Patient.findOneAndUpdate({ _id }, patientData, { new: true });

        res.send(updatedPatient);
    } catch(err) {
        console.log(err);
    }
}

export { fetchPatients, addPatient, followupPatient, loginUser, registerUser, updatePatient };