import {Router} from 'express';
import apiUser from './users.ts';
import apiConversation from './conversation.ts';
import apiMessage from './message.ts';
import apiParticipant from './participant.ts';
import apiAuth from './auth.ts';
const router = Router();

router.use("/users", apiUser);
router.use("/auth", apiAuth);
router.use("/conversation", apiConversation);
router.use("/message", apiMessage);
router.use("/participant", apiParticipant);



export  default router;