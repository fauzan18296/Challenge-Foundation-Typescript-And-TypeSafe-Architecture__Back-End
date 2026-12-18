import type { IRouter } from 'express';
import { Router } from 'express';
import { insertDataUser } from "../controllers/userController.ts"
import { typeRequireUserRole } from "../middlewares/userTypesRoleRequire.ts"
const userRouter: IRouter = Router();
userRouter.post('/', typeRequireUserRole, insertDataUser);
export default userRouter;