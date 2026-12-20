import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";


const registerUser = (req, res) => {
    // Logic for registering a user
    console.log(req.body, req.header);
    
    res.send(new ApiResponse(200, "Registration in progress", null));
}

const loginUser = (req, res) => {
    res.send(new ApiResponse(200, "Login successful", null));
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