import express from "express"
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js"
import authRouter from "./routes/authRoutes.js";
import hotelRouter from "./routes/hotelRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import paymentRouter from "./routes/paymentRoutes.js";
import { transporter } from "./configs/email.js";





transporter.verify((error, success) => {
  if (error) {
    console.log("Email Error:", error);
  } else {
    console.log("Email Server Ready");
  }
});

connectDB()

const app = express()


app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use("/api/auth", authRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/admin", adminRoutes);
app.use("/api/payments", paymentRouter);

app.get("/",(req,res)=> res.send("Api is working"))



const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>console.log(`server running on port ${PORT}`));
