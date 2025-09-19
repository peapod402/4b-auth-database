const User = require("./userModel")
const bcrypt = require("bcrypt")

//get All Users

//Create User 

const createUser = async userData => {
        /*
        userData = {
        username: "user123",
        password: "their_password"
}
        
        */
    try {    
    const salt = await bcrypt.genSalt();

    const hashedPassword = bcrypt.hash(userData.password, salt)
    const secureUserData = {
        username: userData.username,
        password: hashedPassword
    }
    const newUser = await User.create(secureUserData);
    return newUser;
    } catch (error) {
        throw error
    }
    
}

//Login User
const loginUser = async (userData) => {
    try {
        //find the username that we'are trying to login as 
        //.find - returns data as an array
        // .findOne - returns a single item 
        const user = await User.findOne ({
            username: loginData.username})
            if (!user){
                throw "User not found"
            }
            //compare the passwords
            const isCorrectPassword = await bcrypt.compare(loginData.password, user.password)
            return isCorrectPassword;

    }catch (error) {
        throw error
    }
}


module.exports = {
    createUser,
    loginUser,
}