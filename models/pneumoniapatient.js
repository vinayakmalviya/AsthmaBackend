import mongoose, { Schema } from 'mongoose';

const patientSchema = new Schema({
    _id: String,
    name: String,
    age: String,
    fever: String,
    cough: String,
    exploration: String,
    hemarchotisis: String,
    chestpain: String,
    clinical_findings: String,
    xray_findings: String,
    ct_scan_findings: String,
    wbc_count: String,
    relevant_investigation: String,
    hypertension: String,
    diabetes: String,
    ischemic_heart_disease: String,
    astophosis: String,
    obesity: String,
    renal_disease: String,
    liver_disease: String,
    alcoholism: String,
    malignesis: String,
    diagnosis: String
});

export default mongoose.model('pneumoniapatients', patientSchema);
