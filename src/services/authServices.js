import pool from "../db/config.js";
import ApiError from "../utils/apiError.js";


const findUserService = async ({username}) => {
    try {
        const query = `SELECT * FROM USERS WHERE user_name = $1;`;
        const params = [username];
        const user = await pool.query(query, params);
        return user.rows[0];
    } catch (error) {
        console.log(error);
        return new ApiError(500, "Failed to fetch user, try again");
    }
    
}

const registerUserService = async ({ username, hashedPassword}) => {
    const query = `INSERT INTO USERS (user_name, password) VALUES ($1, $2) RETURNING *`;
    const params = [username, hashedPassword];
    const newUser = await pool.query(query, params)
    return newUser.rows[0];
}

const loginUserService = async () => {

}

const createUserProfileService = async () => {

}

const getUserProfilesService = async () => {

}

const deleteUserProfileService = async () => {

}

const deleteUserService = async () => {

}


export {
    findUserService,
    registerUserService,
    loginUserService,
    createUserProfileService,
    getUserProfilesService,
    deleteUserProfileService,
    deleteUserService
}