import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken"


import {
    findUserService,
    registerUserService,
    loginUserService,
    createUserProfileService,
    getUserProfilesService,
    deleteUserProfileService,
    deleteUserService
} from "../services/authServices.js";


dotenv.config();
const saltRound = parseInt(process.env.SALT_ROUND) || 10;
const secretKey = process.env.JWT_SECRET;

const registerUser = async (req, res) => {
    const { username, password } = req.body;
    if(!username || !password) {
        res.send(new ApiError(400, "Both username and password required!")).end();
    }
    console.log({"Username": username, "Password": password});
    
    // 1. does username exist?
    // const userExist = await findUserService({username});
    // if(userExist) {
    //     res.send(new ApiError(401, "User already exist!!!")).end();
    // }

    // 2. password hashing. 
    console.log(typeof(saltRound));
    
    bcrypt.hash(password, saltRound, (err, hash) => {
        const hashedPassword = hash;
        console.log('hashed password:', hashedPassword);
        console.log(err?.message);
    });

    // 3. save userand password to database, 
    // const newUser = await registerUserService({username, hashedPassword})
    // if(!newUser) {
    //     res.send(new ApiError(500, "Failed to register, try again")).end();
    // }
    // console.log(newUser);
    
    // 4. jsonweb token creation
    const token = jwt.sign({
        exp: Math.floor(Date.now() / 1000) + (60 * 60),
        data: username
    }, secretKey);

    // 5. Response to user
    res.send(new ApiResponse(200, "Registration successfull", {token: token})).end();
}

const loginUser = async (req, res) => {
    const { username, password } = req.body;
    if (!username, !password) {
        res.send(new ApiError(401, "Both username and password required!")).end();
    }

    // const fetchUser = await findUserService({username});
    // if(!fetchUser) {
    //     res.send(new ApiError(401, "User does not exist, Register Yourself!"))
    // }

    const passwordCompare = await bcrypt.compare(password, fetchUser.password);
    if(!passwordCompare) {
        res.send(new ApiError(402, "Credential Invalid")).end();
    }

    const token = jwt.sign({
        exp: Math.floor(Date.now() / 1000) + (60 * 60),
        data: username
    }, JWT_SECRET);

    res.send(new ApiResponse(200, "login Successfull", {token: token})).end();
}

const createUserProfile = (req, res) => {
    res.send("User profile created successfully");
}

const getUserProfiles = (req, res) => {
    res.send("User profiles fetched successfully");
}

const deleteUserProfile = (req, res) => {
    res.send("User profile deleted successfully");
}

const deleteUser = (req, res) => {
    res.send("User deleted successfully");
}

export {
    registerUser,
    loginUser,
    createUserProfile,
    getUserProfiles,
    deleteUserProfile,
    deleteUser
}