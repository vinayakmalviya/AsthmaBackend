import User from '../models/copduser';
import Patient from '../models/copdpatient';
import shortid from 'shortid';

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

/* const updateUser = async (req, res) => {
    try {
        const { _id } = req.params;

        const newData = req.body;


    }
} */

const addPatient = async (req, res) => {
    try {
        const NewPatient = new Patient({ ...req.body });

        const id = shortid.generate();

        NewPatient._id = id;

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

const searchPatient = async (req, res) => {
    try{
        const { findID, name, age } = req.body;

        if(findID) {
            const ids = await Patient.find({ name: name, age: age }, { _id: 1 });

            if(!ids) return res.send({ _error: "Patients Not Found" });

            return res.send(ids);
        } else {
            const { _id } = req.body;

            if(!_id) return res.send({ _error: "Patient ID not received" });

            const patient = await Patient.findOne({ ...req.body });

            if(!patient) return res.send({ _error: "Patient Not Found "});

            return res.send(patient);
        }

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

export { loginUser, registerUser, addPatient, fetchPatients, searchPatient };