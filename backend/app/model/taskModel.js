import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    teacherName: {
      type: String,
      required: true,
      trim: true,
    },
    slotDate: {
      type: String,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["available", "booked"],
      default: "available",
    },
    bookedBy: {
      type: String,
      default: null,
    }, 
  },
  { timestamps: true, versionKey: false },
);

taskSchema.index({ slotDate: 1, startTime: 1 }, { unique: true });

export const taskModel = mongoose.model("Slots", taskSchema);
