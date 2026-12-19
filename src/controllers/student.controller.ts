import { Request, Response } from "express";
import mongoose from "mongoose";
import Student from "../models/student.model";

// Helper function to check if an error is a MongoDB duplicate key error (code 11000)
const isDuplicateKeyError = (error: unknown): boolean => {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code: unknown }).code === 11000
  );
};

// Helper function to handle common database errors cleanly
const handleError = (res: Response, error: unknown): void => {
  if (isDuplicateKeyError(error)) {
    res.status(409).json({
      success: false,
      message: "A student with this email already exists",
    });
    return;
  }

  if (error instanceof mongoose.Error.ValidationError) {
    const messages = Object.values(error.errors).map((err) => err.message);
    res.status(400).json({
      success: false,
      message: messages.join(", "),
    });
    return;
  }

  if (error instanceof mongoose.Error.CastError) {
    res.status(400).json({
      success: false,
      message: "Invalid student ID format",
    });
    return;
  }

  console.error("Student controller error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

// 1. Create a new student
export const createStudent = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { name, age, email, course } = req.body ?? {};

    const student = await Student.create({
      name,
      age,
      email,
      course,
    });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// 2. Get all students
export const getAllStudents = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// 3. Get a single student by ID
export const getStudentById = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid student ID format",
      });
      return;
    }

    const student = await Student.findById(id);

    if (!student) {
      res.status(404).json({
        success: false,
        message: "Student not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// 4. Update a student by ID
export const updateStudent = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid student ID format",
      });
      return;
    }

    const { name, age, email, course } = req.body ?? {};
    const updateData: {
      name?: string;
      age?: number;
      email?: string;
      course?: string;
    } = {};

    if (name !== undefined) updateData.name = name;
    if (age !== undefined) updateData.age = age;
    if (email !== undefined) updateData.email = email;
    if (course !== undefined) updateData.course = course;

    const updatedStudent = await Student.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      res.status(404).json({
        success: false,
        message: "Student not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: updatedStudent,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// 5. Delete a student by ID
export const deleteStudent = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid student ID format",
      });
      return;
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      res.status(404).json({
        success: false,
        message: "Student not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    handleError(res, error);
  }
};
