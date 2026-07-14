import Attendance from "../models/attendance.js";

export const MarkAttendance = async (req, res) => {
    try {

        const { status } = req.body;

        if (!status) {
            return res.status(400).json({message: "Status is required."
});
        }

        const attendance = await Attendance.create({userId: req.user.id,status: status});

        return res.status(201).json({message: "Attendance marked successfully.",attendance});

    } catch (error) {
        return res.status(500).json({message: error.message});
    }
};

export const getTodayAttendance = async (req, res) => {
    try {

        const allAttendance = await Attendance.find({
            userId: req.user.id
        });

        const today = new Date().toDateString();

        const attendance = allAttendance.filter((item) => {
            return new Date(item.createdAt).toDateString() === today;
        });

        return res.status(200).json({
            message: "Today's attendance fetched successfully.",
            attendance
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export const getAttendanceByDate = async (req, res) => {
    try {

        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                message: "Date is required."
            });
        }

        const allAttendance = await Attendance.find({
            userId: req.user.id
        });

        const attendance = allAttendance.filter((item) => {
            return new Date(item.createdAt).toDateString() === new Date(date).toDateString();
        });

        return res.status(200).json({
            message: "Attendance fetched successfully.",
            attendance
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
