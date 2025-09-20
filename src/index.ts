import express, { type Request, type Response  } from "express"
const app = express()

import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

app.use(express.json())




app.post("/signup" , async (req : Request, res  : Response)  => {


    const body  = req.body
    console.log(body);


    const response = await  prisma.user.create({
      data : {
        email : body.email , password : body.password
      }
    })

    if(response.id){
        res.send("user succsfully created")
        return 
    }

    

res.send("Internal server error")
return 

})




app.post("/signin" , async(req : Request , res : Response) => {
   const body :  { email : string , password : string} = req.body 

   const response = await prisma.user.findFirst({
    where : {
        email : body.email ,
        password :  body.password
    }
   })

   if(response?.id){
      res.send("singned suceesfully")
      return 
   }

    res.send("internal server error")
    return 
   
})


app.get("/" , async(req : Request , res : Response)=> {
   
    const response = await prisma.user.findMany()

    res.send((response))
    return 
})


app.listen(3000 , ()=>{
    console.log("app is listening on port 3000")
})