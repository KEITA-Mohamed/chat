

export interface User {

    username: string;
    email: string;
    status?: 'online' | 'offline' | 'away';
    avatarUrl?: string;
}
export interface SafeUser {
    _id: string;
    username: string;
    email: string;
    status?: 'online' | 'offline' | 'away';
    avatarUrl?: string;
}

export interface CreateUserResponse {
    message: string;
    user: SafeUser;
    success: boolean;
}

export interface CreateUserInput {
    username: string;
    email: string;
    password: string;
}