import mongoose, { Schema } from 'mongoose';

var patientSchema = new Schema({
    _id : String,
    name : String,
    age : Number,
    gender : String,
    mobile_no: Number,
    visit_date: String,
    symptoms: Array,
    exposure: {
        host_factors: Array,
        cig_packs: Number,
        smoking_index: Number,
        tobacco_smoke: Array,
        occupation: Array,
        pollution: Array,
        history_infection: Array,
        other_infection: String
    },
    pre_broncho:{
        fev1: Number,
        fec: Number,
        fev1_fevc: Number,
        fef: Number
    },
    post_broncho:{
        fev1: Number, 
        fec: Number,
        fev1_fevc: Number,
        fef: Number
    },
    spiro_grade: String,
    spiro_grade_type: String,
    severity_method: String,
    cat_score: Number,
    mmrc_score: Number,
    one_or_more_exacerbations: Boolean,
    one_or_more_hospitalizations: Boolean,
    gold_grade: String,
    wbc_count: Number,
    x_ray_findings: String,
    ecg: String,
    echo_2D: String,
    pasp: String,
    other_investigations: String,
    eos_count: Number,
    init_treatment: String,
    follow_up:{
        symptoms: Array,
        eos_count: Number,
        algo: String,
        new_treatment: String,
        additional_instr: String,
        visit_date: String
    }
});

export default mongoose.model('copdpatient', patientSchema);