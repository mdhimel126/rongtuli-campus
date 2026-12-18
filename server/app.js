import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import healthRoutes from "./routes/healthRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import clubRoutes from "./routes/clubRoutes.js";
import membershipRoutes from "./routes/membershipRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import studentDashboardRoutes from "./routes/studentDashboardRoutes.js";

const app=express();

app.use(cors({
    origin:process.env.CLIENT_URL || "http://localhost:5173",
    credentials:true,
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use("/api/health",healthRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/clubs",clubRoutes);
app.use("/api/memberships",membershipRoutes);
app.use("/api/events",eventRoutes)
app.use("/api/student-dashboard", studentDashboardRoutes);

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