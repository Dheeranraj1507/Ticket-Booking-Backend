import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/config/database.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, ()=>{
            console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
        })
    } catch (error) {
        console.log(`Failed to start server: ${error.message}`);
        process.exit(1);
    }
}

startServer();