




const findUserService = async ({username}) => {
    const query = `SELECT * FROM USERS WHERE username = ${username}`;
}

const registerUserService = async ({ username, hashedPassword}) => {
    const query = `INSERT INTO USERS (%{username}, %{hashedPassword})`;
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