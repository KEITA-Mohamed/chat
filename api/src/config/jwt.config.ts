import jwt, { JwtPayload } from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { findUserById } from "../queries/users.queries.ts";
import { IUser } from "../database/models/user.model.ts";


// Secret JWT
const secret = '778586c7-d750-4f5e-801f-8d35e8cddc23';

// Étendre Request pour ajouter .user et les méthodes auth
declare global {
    namespace Express {
        interface Request {
            user?: IUser;
            isAuthenticated?: () => boolean;
            logout?: () => void;
            login?: (user: IUser) => void;
        }
    }
}

// Créer le token JWT
const createJwtToken = ({user = null, id = null,}: { user?: IUser | null; id?: string | null; }): string => {
    const userId = id ?? (user?._id?.toString() ?? null);
    if (!userId) {
        throw new Error("User ID is required to create token");
    }

    const jwtToken = jwt.sign(
        {sub: userId, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24}, secret);
    return jwtToken;
};

const checkExpirationToken = (token: JwtPayload, res: Response): JwtPayload => {
    const tokenExp = token.exp!;
    const nowInSec = Math.floor(Date.now() / 1000);

    if (nowInSec <= tokenExp) {
        return token;
    } else if (nowInSec - tokenExp < 60 * 60 * 24) {
        const refreshedToken = createJwtToken({ id: token.sub as string });
        res.cookie('jwt', refreshedToken);
        return jwt.verify(refreshedToken, secret, { ignoreExpiration: true }) as JwtPayload;
    } else {
        throw new Error('Token expired');
    }
};

export const extractUserFromToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const token = req.cookies?.jwt;

    if (token) {
        try {
            let decodedToken = jwt.verify(token, secret, { ignoreExpiration: true }) as JwtPayload;
            decodedToken = checkExpirationToken(decodedToken, res);

            const user = await findUserById(decodedToken.sub as string);

            if (user) {
                req.user = user;
                next();
            } else {
                res.clearCookie('jwt');
                res.redirect('/');
            }
        } catch (e) {
            res.clearCookie('jwt');
            res.redirect('/');
        }
    } else {
        next();
    }
};

export const addJwtFeatures = (req: Request, res: Response, next: NextFunction): void => {
    req.isAuthenticated = () => !!req.user;
    req.logout = () => res.clearCookie('jwt');
    req.login = (user: IUser) => {
        const token = createJwtToken({ user });
        res.cookie('jwt', token);
    };
    next();
};


//app.use(extractUserFromToken);
//app.use(addJwtFeatures);
