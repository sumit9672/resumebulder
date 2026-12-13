import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema({
  position: { type: String, default: "" },
  company: { type: String, default: "" },
  started: { type: String, default: "" },
  ended: { type: String, default: "" },
  jobDesc: { type: String, default: "" },
});

const educationSchema = new mongoose.Schema({
  course: { type: String, default: "" },
  institute: { type: String, default: "" },
  started: { type: String, default: "" },
  ended: { type: String, default: "" },
});

const projectSchema = new mongoose.Schema({
  title: { type: String, default: "" },
  tech: { type: String, default: "" },
  description: { type: String, default: "" },
});

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    slug: { type: String, required: true, unique: true },
    resumeTitle: { type: String, required: true, trim: true },
    template: { type: String, default: "classic" },
    font: { type: String, default: "'Poppins', sans-serif" },
    background: { type: String, default: "tile1.png" },
    personalInfo: {
      fullName: { type: String, default: "" },
      email: { type: String, default: "" },
      mobile: { type: String, default: "" },
      address: { type: String, default: "" },
      objective: { type: String, default: "" },
      dob: { type: String, default: "" },
      gender: { type: String, default: "Male" },
      religion: { type: String, default: "Hindu" },
      nationality: { type: String, default: "Indian" },
      maritalStatus: { type: String, default: "Single" },
      hobbies: { type: String, default: "" },
      languages: { type: String, default: "" },
    },
    experiences: [experienceSchema],
    educations: [educationSchema],
    skills: [{ type: String }],
    declaration: {
      type: String,
      default:
        "I hereby declare that above information is correct to the best of my knowledge and can be supported by relevant documents as and when required.",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);
