import express from "express";
import { createClient } from '@supabase/supabase-js'
import { isUserAndPasswodExist } from "./middleware/is_user_and_password_exist.js";
import "dotenv/config";

export const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY 
)

const app = express()
app.use(express.json());

app.listen(3000, ()=>{
    console.log("the server is ready: ");
})

app.post("/login", isUserAndPasswodExist, (req, res)=>{
    try{
        res.send("login successful")
    } catch (error){
        res.send("the problem is in post/login", error)
    }
})

app.post("/products", isUserAndPasswodExist, async (req, res)=>{
    try{
        let getAll = await supabase.from("products").select("*") 
        res.send(getAll)
    } catch (error){
        res.send("the problem is in get/products", error)
    }
})