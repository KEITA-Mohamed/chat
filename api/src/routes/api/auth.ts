import {Router, Request, Response, NextFunction} from 'express';
import {findByEmail} from "../../queries/users.queries.ts";
import {IUser} from "../../database/models/user.model.ts";

const router : Router = Router();

interface AuthenticatedRequest extends Request {
    login: (user: IUser) => void;
    logout: () => void;
}

router.post("/login", async (req: Request, res: Response, next: NextFunction): Promise<void> =>{

    try{

        const {email, password} = req.body;
       // console.log(req.body);

        const user = await findByEmail(email);

        if(user){
            const match = await user.comparePassword(password);

            if(match){


                const typedReq = req as AuthenticatedRequest;
                typedReq.login(user);

                res.status(200).json({
                    message: "Connexion réussie",
                    success: true,
                    user: {
                        _id: user._id,
                        username: user.username,
                        email: user.email,
                        avatarUrl: user.avatarUrl,
                    }
                });

            }else {
                res.status(401).json({
                    message: 'Mot de passe incorrect',
                    success: false,
                });
            }

        } else {
            res.status(401).json({
                message: 'Utilisateur non trouvé',
                success: false,
            });
        }


    }catch(e){
        next(e);
    }
})


router.delete('/signout', async (req: Request, res: Response): Promise<void> => {
    (req as AuthenticatedRequest).logout();
    res.status(200).json({
        message: 'deconnexion réussie',
        success: true,
    });
});


export default router;


