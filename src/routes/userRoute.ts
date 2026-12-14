import type { IRouter } from 'express';
import { Router } from 'express';
import { insertDataUser } from "../controllers/userController.js"
const userRouter: IRouter = Router();
userRouter.post('/', insertDataUser);
export default userRouter;