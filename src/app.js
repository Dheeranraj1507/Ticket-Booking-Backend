import express from "express";
import cors from "cors";
import {notFound,errorHandler} from "./middlewares/errorHandler.js"
import userRoutes from "./routes/userRoutes.js";
import eventRoutes from "./routes/eventRoutes.js"

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.get("/", (req,res)=>{
    res.status(200).json({
        success: true,
        message: "Ticket Booking API is running..."
    })
})

app.use("/api/users",userRoutes);
app.use("/api/events",eventRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;