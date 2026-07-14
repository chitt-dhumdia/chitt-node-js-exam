import User from "../models/faculty.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const register = async(req,res)=>{

    try {

        const {name,email,password,confirmPassword} = req.body 

    if(!name || !email || !password){
        return res.status(400).json({message:"please fill all the details..."})
    }

    const existUser = await User.findOne({email})

    if(existUser){

        return res.status(400).json({message:"user exist"})
    }

    if(password != confirmPassword){
        return res.status(400).json({message:"password and confirmpassword are not same"})
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password,salt)
    
    const user = await User.create({...req.body,password:hashPassword})
    return res.status(200).json({message:"user register successfully"})
        
    } catch (error) {
       return res.status(500).json({message:"something wrong"}) 
    }

}

export const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All field are required."
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not exists."
            });
        }

        const isValid = await bcrypt.compare(password, user.password);

        if (!isValid) {
            return res.status(400).json({
                message: "Wrong Password."
            });
        }

        const payload = {
            id: user.id,
            name: user.name,
            role: user.role
        };

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "Login Success.",
            userId: user.id,
            role: user.role,
            token
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
    
};