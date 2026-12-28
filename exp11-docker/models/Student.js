import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: [true, 'rollNo is required'],
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'name is required'],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, 'age is required'],
      min: [1, 'age must be a positive number'],
      max: [120, 'age must be realistic'],
    },
    branch: {
      type: String,
      required: [true, 'branch is required'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model('Student', studentSchema);
export default Student;
