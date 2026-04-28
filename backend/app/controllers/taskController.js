import { taskModel } from "../model/taskModel.js";

const SLOT_MINUTES = 15;
const TEACHER_NAME = "John Teacher";

const toMinutes = (time) => {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
};

const buildDateTime = (slotDate, time) => new Date(`${slotDate}T${time}:00`);

export const createTask = async (req, res) => {
  try {
    const { slotDate, startTime } = req.body;

    if (!slotDate || !startTime) {
      return res.status(400).json({ message: "slotDate and startTime are required" });
    }

    const slotStart = buildDateTime(slotDate, startTime);
    if (Number.isNaN(slotStart.getTime())) {
      return res.status(400).json({ message: "Invalid date or time format" });
    }

    if (slotStart <= new Date()) {
      return res.status(400).json({ message: "Past time slots cannot be added" });
    }

    const endMinutes = toMinutes(startTime) + SLOT_MINUTES;
    if (endMinutes > 24 * 60) {
      return res.status(400).json({ message: "Invalid slot time range" });
    }

    const endHour = String(Math.floor(endMinutes / 60)).padStart(2, "0");
    const endMinute = String(endMinutes % 60).padStart(2, "0");
    const endTime = `${endHour}:${endMinute}`;

    const newStart = toMinutes(startTime);
    const newEnd = toMinutes(endTime);
    const existingSlots = await taskModel.find({ slotDate });

    const hasOverlap = existingSlots.some((slot) => {
      const existingStart = toMinutes(slot.startTime);
      const existingEnd = toMinutes(slot.endTime);
      return newStart < existingEnd && existingStart < newEnd;
    });

    if (hasOverlap) {
      return res.status(400).json({ message: "Slot overlaps with an existing slot" });
    }

    const task = await taskModel.create({
      teacherName: TEACHER_NAME,
      slotDate,
      startTime,
      endTime,
    });

    return res.status(201).json({ success: true, slot: task });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { studentName } = req.body;

    if (!studentName) {
      return res.status(400).json({ message: "studentName is required to book slot" });
    }

    const task = await taskModel.findOneAndUpdate(
      { _id: id, status: "available" },
      { status: "booked", bookedBy: studentName },
      { new: true },
    );

    if (!task) {
      return res.status(400).json({ message: "Slot not available for booking" });
    }

    return res.status(200).json({ success: true, slot: task, message: "Slot booked successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await taskModel.deleteOne({ _id: id });
    return res.status(200).json({ success: true, message: "slot delete successful" });
  } catch (error) {
    return res.status(400).json({ success: false, message: "slot delete failed", error: error.toString() });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const task = await taskModel.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Slot not found" });
    return res.status(200).json(task);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllSlots = async (_req, res) => {
  try {
    const slots = await taskModel.find().sort({ slotDate: 1, startTime: 1 });
    return res.status(200).json({
      success: true,
      teacherName: TEACHER_NAME,
      totalSlots: slots.length,
      slots,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAvailableSlots = async (_req, res) => {
  try {
    const slots = await taskModel.find({ status: "available" }).sort({ slotDate: 1, startTime: 1 });
    return res.status(200).json({ success: true, slots });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
