import express from "express";
import prisma from "./lib/prisma.js";
import cors from "cors";


const app = express();
app.use(
  cors({
    origin:[ "http://localhost:5173",
    "https://portfolio-frontend-ruby-two.vercel.app"],
    credentials: true,
  })
);
app.use(express.json());

app.post("/get-in-touch", async (req, res) => {
  try {
    const { email, name, content } = req.body;
    
    const foundUser  = await prisma.user.findFirst({
      where:{
        email : email
      } 
    })

    if(foundUser){
      res.status(409).json({
        message : "Email already present ! contacting you soon"
      })
    }else{
        const customer = await prisma.user.create({
        data: {
          email,
          name,
          content,
        },
      });


      res.status(201).json({
        success: true,
        customer,
      }); 
    }
  } catch (err: any) {
  
    res.status(500).json({
      success: false,
      code: err.code,
      message: err.message,
      meta: err.meta,
    });
  }
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});