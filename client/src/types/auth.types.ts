export type loginResponse = {
    success: boolean;
    message: string;
    user?: {
        _id: string;
        username: string;
        email: string;
        avatarUrl?: string;
    };
};
