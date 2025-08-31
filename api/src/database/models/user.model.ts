import mongoose, { Schema, Document, Model, Types } from 'mongoose';
import bcrypt from 'bcrypt';


export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    avatarUrl?: string;
    status: 'online' | 'offline' | 'away';
    following: Types.ObjectId[];
    lastSeen?: Date;
    createdAt?: Date;
    updatedAt?: Date;

    comparePassword(password: string): Promise<boolean>;
}

export interface IUserModel extends Model<IUser> {
    hashPassword(password: string): Promise<string>;
}


const userSchema = new Schema<IUser, IUserModel>({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatarUrl: { type: String, default: "/images/default-profile.svg" },
    status: { type: String, enum: ['online', 'offline', 'away'], default: 'offline' },
    following: [{ type: Schema.Types.ObjectId, ref: 'user' }],
    lastSeen: { type: Date }
}, { timestamps: true });


userSchema.statics.hashPassword = function (password: string): Promise<string> {
    return bcrypt.hash(password, 10);
};

userSchema.methods.comparePassword = function (password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
};


const UserModel = mongoose.model<IUser, IUserModel>('user', userSchema);
export default UserModel;
