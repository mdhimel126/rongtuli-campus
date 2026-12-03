import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import healthRoutes from "./routes/healthRoutes.js";

const app=express();

app.use(cors({
    origin:process.env.CLIENT_URL || "http://localhost:5173",
    credentials:true,
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use("/api/health",healthRoutes);

app.get("/",(req,res)=>{
    res.json({
        message:"Welcome to Rangtuli Backend"
    });
});

app.use((req,res)=>{
    res.status(404).json({
        success:false,
        message:"API route not found"
    });
});
export default app;