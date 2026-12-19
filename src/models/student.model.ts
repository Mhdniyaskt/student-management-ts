import mongoose, { Schema } from "mongoose";

// 1. TypeScript interface describing the shape of a Student
export interface IStudent {
  name: string;
  age: number;
  email: string;
  course: string;
}

// 2. Mongoose schema defining database structure and validation rules
const studentSchema = new Schema<IStudent>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [1, "Age must be at least 1"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// 3. Mongoose model used to interact with the "students" collection in MongoDB
const Student = mongoose.model<IStudent>("Student", studentSchema);

export default Student;
