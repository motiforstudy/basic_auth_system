import { supabase } from "../server.js"

export async function isUserAndPasswodExist(req, res, next){
    try{
        let getBody = req.body
        let getAllUsers = await supabase.from("users").select("*") 
        for (let user of getAllUsers["data"]){
            if (user["name"] === getBody["name"]){
                return next()
            }
        }
        res.send("the user or the password are incorrect")
    }catch (error){
        res.send("the problem is on the middleware")
    }
}