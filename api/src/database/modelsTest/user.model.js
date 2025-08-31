

const mongoose = require("mongoose");
const Schema = mongoose.Schema;



const userSchema = new Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    avatarUrl: { type: String },
    status: { type: String, enum: ['online', 'offline', 'away'], default: 'offline' },
    lastSeen: { type: Date }
}, { timestamps: true });


const UserModel = mongoose.model('user', userSchema);


module.exports = UserModel;