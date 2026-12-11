import type { Request,Response } from "express";
import pool from "../dbconnection.js"
import bcrypt from "bcrypt"
const salt = 12;

export const handleUserSignup = async (req:Request,res:Response) => {
    const {username,email,password} = req.body
    const hashing = bcrypt.hash(password,salt)
    try{
        const queryResult = await pool.query(`INSERT INTO users (username,email,password) VALUES ($1,$2,$3)`,
                [username,email,hashing]
        )
    }catch(error) {
        console.log(error)
        console.log("DB PORT:", process.env.DB_PORT);
        return res.status(500).send("Something went wrong")

    }
    return res.status(200).send("Signup successfully")
};