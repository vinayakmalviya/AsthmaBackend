import Patient from '../models/patient';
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
        
        if(users) return res.send([{ _error: "An account has already been made using the entered Email ID" }]);

        const NewUser = new User({ ...req.body });
        res.send(NewUser.save());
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
        res.send(NewPatient.save());
    } catch(err) {
        console.log(err);
    }
}

const followupPatient = async (req, res) => {
    try {
        const followup = await Patient.find({ ...req.body });
        res.send(followup);
    } catch(err) {
        console.log(err);
    }
}

/* const updatePatient = async (req, res) => {
    try {
        const { _id,  } = 
    }
} */

export { fetchPatients, addPatient, followupPatient, loginUser, registerUser };