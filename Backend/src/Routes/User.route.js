import {Router} from 'express';
import {Login, Logout,resetPasswordLink,SignUp,signUp_SendEmail} from '../Controller/Login.controller.js';
import {verifyToken} from '../Middlewares/auth.middlewares.js';



const router = Router();


router.route('/registerEmail').post(signUp_SendEmail);
router.route('/signup').post(SignUp);
router.route('/login').post(Login);
router.route('/logout').post(verifyToken,Logout);
router.route('/reset-password').post(resetPasswordLink);

export default router;
