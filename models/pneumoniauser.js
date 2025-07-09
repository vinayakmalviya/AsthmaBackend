import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

const SALT_WORK_FACTOR = 10;

var userSchema = new Schema({
    name: String,
    email: String,
    phone: {
        type: Number,
        unique: true,
    },
    hospital: String,
    password: String,
});

userSchema.pre('save', function(next) {
    const user = this;

    if(!user.isModified("password")) return next();

    bcrypt.genSalt(SALT_WORK_FACTOR, function(err, salt) {
        if(err) return next(err);

        bcrypt.hash(user.password, salt, function(err, hash) {
            if(err) return next(err);

            user.password = hash;
            next();
        });
    });
});

userSchema.methods.comparePassword = function(password) {
    return bcrypt.compareSync(password, this.password);
}

export default mongoose.model('pneumoniausers', userSchema);