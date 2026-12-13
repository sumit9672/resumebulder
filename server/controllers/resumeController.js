import crypto from "crypto";
import Resume from "../models/Resume.js";

const makeSlug = (title = "resume") => {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${base || "resume"}-${crypto.randomBytes(3).toString("hex")}`;
};



export const getMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getResumeBySlug = async (req, res) => {
  try {
    const resume = await Resume.findOne({ slug: req.params.slug });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createResume = async (req, res) => {
  try {
    const {
      resumeTitle,
      template,
      font,
      background,
      personalInfo,
      experiences,
      educations,
      skills,
      declaration,
    } = req.body;

    const title = resumeTitle || `resume${Date.now()}`;
    const resume = await Resume.create({
      userId: req.user._id,
      slug: makeSlug(title),
      resumeTitle: title,
      template: template || "classic",
      font: font || "'Poppins', sans-serif",
      background: background || "tile1.png",
      personalInfo: personalInfo || {},
      experiences: experiences || [],
      educations: educations || [],
      skills: skills || [],
      declaration:
        declaration ||
        "I hereby declare that above information is correct to the best of my knowledge and can be supported by relevant documents as and when required.",
    });

    res.status(201).json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ slug: req.params.slug, userId: req.user._id });
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    const updatable = [
      "resumeTitle",
      "template",
      "font",
      "background",
      "personalInfo",
      "experiences",
      "educations",
      "skills",
      "declaration",
    ];
    updatable.forEach((field) => {
      if (req.body[field] !== undefined) {
        resume[field] = req.body[field];
      }
    });

    await resume.save();
    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const deleted = await Resume.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!deleted) return res.status(404).json({ message: "Resume not found" });
    res.json({ message: "Resume deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const cloneResume = async (req, res) => {
  try {
    const original = await Resume.findOne({ slug: req.params.slug, userId: req.user._id });
    if (!original) return res.status(404).json({ message: "Resume not found" });

    const copyTitle = `${original.resumeTitle} (Copy)`;
    const cloned = await Resume.create({
      userId: req.user._id,
      slug: makeSlug(copyTitle),
      resumeTitle: copyTitle,
      template: original.template,
      font: original.font,
      background: original.background,
      personalInfo: original.personalInfo,
      experiences: original.experiences,
      educations: original.educations,
      skills: original.skills,
      declaration: original.declaration,
    });

    res.status(201).json(cloned);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
