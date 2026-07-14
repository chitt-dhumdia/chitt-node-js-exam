import { Router } from "express";
import { login, register } from "../controllers/user.controller.js";
import { MarkAttendance,getTodayAttendance,getAttendanceByDate} from "../controllers/attendance.controller.js";
import { verifyToken } from "../middleware/auth.js";

const userRouter = Router();
//user register
userRouter.post("/register", register);
//user login
userRouter.post("/login", login);

// Attendance 
userRouter.post("/attendance", verifyToken, MarkAttendance);

// today attendance
userRouter.get("/attendance/today", verifyToken, getTodayAttendance);

//date_filter_attendance
userRouter.get("/attendance", verifyToken, getAttendanceByDate);

export default userRouter;