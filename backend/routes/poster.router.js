import dotenv from "dotenv";
import express from "express";
import multer from "multer";
import path from "path";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { v2 as cloudinary } from "cloudinary";
import { submitForm, checkEmail } from "../controllers/poster.controller.js";
dotenv.config();

cloudinary.config({
	cloud_name: process.env.CLOUD_NAME,
	api_key: process.env.API_KEY,
	api_secret: process.env.API_SECRET,
});

const storage = new CloudinaryStorage({
	cloudinary,
	params: async (req, file) => {
		const fullName = (req.body.fullName || 'applicant').replace(/\s+/g, '_');
		const ext = path.extname(file.originalname || '').toLowerCase();
		const isPresentation = file.fieldname === "document";
		const isResearchSummary = file.fieldname === "researchSummary";

		if (isPresentation || isResearchSummary) {
			const folder = isPresentation
				? "RSC2027/POSTER/presentations"
				: "RSC2027/POSTER/researchSummaries";
			return {
				folder,
				resource_type: "raw",
				public_id: `${fullName}_${file.fieldname}_${Date.now()}${ext}`,
			};
		}

		return {
			folder: "RSC2027/POSTER/collegeIds",
			allowed_formats: ["jpg", "png", "pdf", "jpeg"],
			public_id: `${fullName}_${file.fieldname}_${Date.now()}`,
		};
	},
});

const fileFilter = (req, file, cb) => {
	const ext = path.extname(file.originalname || '').toLowerCase();
	if (file.fieldname === "document") {
		if (![".ppt", ".pptx"].includes(ext)) {
			return cb(new Error("PowerPoint presentation must be a .ppt or .pptx file."));
		}
	} else if (file.fieldname === "researchSummary") {
		if (![".doc", ".docx"].includes(ext)) {
			return cb(new Error("Research summary must be a .doc or .docx file."));
		}
	} else if (file.fieldname === "collegeId" || file.fieldname === "collegeIdCard") {
		if (![".jpg", ".jpeg", ".png", ".pdf"].includes(ext)) {
			return cb(new Error("College ID must be a .jpg, .jpeg, .png, or .pdf file."));
		}
	}
	cb(null, true);
};

const upload = multer({ storage, fileFilter });
const uploadFields = upload.fields([
	{ name: "document", maxCount: 1 },
	{ name: "researchSummary", maxCount: 1 },
	{ name: "collegeIdCard", maxCount: 1 },
	{ name: "collegeId", maxCount: 1 },
]);

const router = express.Router();

router.post(
	"/",
	(req, res, next) => {
		uploadFields(req, res, (err) => {
			if (err) {
				return res.status(400).json({ message: err.message || "File upload validation failed." });
			}
			next();
		});
	},
	submitForm
);

router.post("/check-email", checkEmail);

export default router;
