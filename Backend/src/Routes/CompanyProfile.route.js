import { verifyToken } from '../Middlewares/auth.middlewares.js';
import { roleMiddleware } from '../Middlewares/role.middleware.js';
import { GetCompany } from "../Controller/CompanyProfile.js";
import {Router} from 'express';


const router = Router();
 
// Allowed roles for sales routes
const salesRoles = ['Super Admin','Admin'];


router.route('/getProfile')
  .get(verifyToken, roleMiddleware(salesRoles), GetCompany);


  export default router;
