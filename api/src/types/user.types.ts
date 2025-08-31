import {Document} from 'mongoose';

export interface CreateUserInput {
    username: string;
    email: string;
    password: string;
}

export interface UserDocument extends CreateUserInput, Document {}