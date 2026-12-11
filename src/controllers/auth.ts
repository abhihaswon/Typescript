import type { Request, Response } from "express";
import pool from "../dbconnection.js"
import bcrypt from "bcrypt"
const saltRounds = 12;

interface Signup {
    username: string,
    email: string,
    password: string
}

interface Login {
    username? : string,
    email? : string,
    password:string
}

// Signup function
export const handleUserSignup = async (req: Request, res: Response) => {
    const { username, email, password } = req.body as Signup
    const hashing = await bcrypt.hash(password, saltRounds)
    console.log(hashing)
    try {
        const queryResult = await pool.query(`INSERT INTO users (username,email,password) VALUES ($1,$2,$3)`,
            [username, email, hashing]
        )
    } catch (error) {
        console.log(error)
        console.log("DB PORT:", process.env.DB_PORT);
        return res.status(500).send("Something went wrong")

    }
    return res.status(200).send("Signup successfully")
};

//Login function
export const handleUsersLogin = async(req: Request, res: Response) => {
    const {username,email,password } = req.body as Login
    if(!username && !email) return res.status(400).send("username or email are required")
    
    try {
        const queryResult = await pool.query(`SELECT * FROM users WHERE email = $1 OR username = $2`,[email,username])
        if(queryResult.rows.length === 0) return res.status(400).send("invail username or email")
        const hashedPass = queryResult.rows[0].password
        const isMatch = await bcrypt.compare(password,hashedPass)
        if (!isMatch) return res.status(400).send("Invaild password")
        return res.status(200).send("Login successfully")
    }
    catch (error) {
        console.log(error)
        return res.status(500).send("something went wrong")
    }
}