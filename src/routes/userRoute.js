import { Router } from "express";
import {
    registerUser, 
    loginUser, 
    createUserProfile, 
    getUserProfiles, 
    deleteUserProfile, 
    deleteUser
} from "../controllers/authController.js";


const router = Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/profile/create").post(createUserProfile);
router.route("/profile").get(getUserProfiles);
router.route("/profile/delete").delete(deleteUserProfile);
router.route("/user/delete").delete(deleteUser);


export default router;
