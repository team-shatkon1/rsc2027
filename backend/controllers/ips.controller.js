import { ipsForm } from "../models/ips.model.js";

export const submitForm = async (req, res) => {
    try {
        const formData = { ...req.body };

        if (typeof formData.team === "string") {
            try {
                formData.team = JSON.parse(formData.team);
            } catch (e) {
                formData.team = [];
            }
        }

        const teamMembers = Array.isArray(formData.team)
            ? formData.team.filter((member) => member && member.name && member.name.trim() !== "")
            : [];

        // Maximum team size is 3 (1 team leader + up to 2 additional members)
        if (teamMembers.length > 2) {
            return res.status(400).json({
                message: "Maximum permitted team size is 3 members (including the team leader).",
            });
        }

        // Prevent duplicate team member emails (including leader email)
        const emails = [formData.email, ...teamMembers.map((m) => m.email)]
            .filter(Boolean)
            .map((e) => e.trim().toLowerCase());
        if (new Set(emails).size !== emails.length) {
            return res.status(400).json({
                message: "Duplicate email addresses are not allowed within a team.",
            });
        }

        formData.team = teamMembers;

        if (!req.files?.document?.[0]) {
            return res.status(400).json({
                message: "PowerPoint presentation (.ppt or .pptx) is required.",
            });
        }
        if (!req.files?.researchSummary?.[0]) {
            return res.status(400).json({
                message: "Research summary document (.doc or .docx) is required.",
            });
        }

        formData.documentURL = req.files.document[0].path;
        formData.researchSummaryURL = req.files.researchSummary[0].path;

        if (req.files?.collegeId || req.files?.collegeIdCard) {
            formData.collegeIdURL = (req.files.collegeId || req.files.collegeIdCard)[0].path;
        }

        const newFormEntry = new ipsForm(formData);
        await newFormEntry.save();

        res.status(201).json({
            message: "Innovative Project Showcasing registration submitted successfully!",
            data: newFormEntry,
        });
    } catch (error) {
        console.error("Error saving IPS form data:", error);
        res.status(500).json({
            message: "An error occurred while submitting the form.",
            error: error.message || error,
        });
    }
};

export const checkEmail = async (req, res) => {
    try {
        const { email } = req.body;
        const record = await ipsForm.findOne({ email });
        if (record) {
            return res.json({ message: "Record found", record });
        }
        return res.json({ message: "Record not found" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};
