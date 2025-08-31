import {Router, Request, Response} from 'express';
import {createUser, findUsers, findUserById} from "../../queries/users.queries.ts"
import {CreateUserInput} from "../../types/user.types.ts"

const router : Router = Router();

router.get("/:id", async (req: Request, res: Response): Promise<void> => {

    const {id} = req.params;

    if(!id) res.status(400).json({message: 'id est obligatoire'});

    try{
        const user = await findUserById(id)

        if(user){
            res.status(200).json(user);
        }else{
            res.status(404).json({message: 'Utilisateur non trouvé'})
        }


    }catch(error){
        console.error('error', error)
        res.status(500).json({message: 'Erreur lors de la recuperation de l\'utilisateur'});
    }
})
router.get("/",  async (_:Request,res:Response)=>{

    try{
        const users = await findUsers();
      //  console.log(users);
        if(users){
           res.status(200).json(users);
        }

    }catch(e){

        res.status(500).json({
            message: "Erreur lors de la recuperation des utilisateurs",
        })
    }
})
router.post("/signup", async (req: Request, res: Response): Promise<void> =>{

    const userData: CreateUserInput = req.body;
    try{
       const newUser =  await createUser(userData);
        res.status(201).json({
            message: "Utilisateur crée avec succes",
            user: {
               username: newUser.username, email: newUser.email,
            },
            success: true,
        });

    }catch(e){
        console.error(e);
        res.status(500).json({
            message: "Erreur lors de la creation de l'utilisateur",
            success: false,
        })
    }

})




export default router;

