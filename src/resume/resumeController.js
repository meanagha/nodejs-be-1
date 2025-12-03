// controllers/resumeController.js
const db = require("../../config/db");

// Get full structured resume data (Experiences and Skills)
exports.getFullResume = async (req, res) => {
    const userId = req.user.id;
    try {
        const experiences = await db.query(
            "SELECT * FROM backend.educator_experiences WHERE user_id = $1 ORDER BY start_date DESC",
            [userId]
        );
        const skills = await db.query(
            "SELECT * FROM backend.educator_skills WHERE user_id = $1",
            [userId]
        );
        res.status(200).json({ experiences: experiences.rows, skills: skills.rows });
    } catch (error) {
        res.status(500).json({ message: "Error retrieving resume data." });
    }
};

// Add a new work experience
exports.addExperience = async (req, res) => {
    const userId = req.user.id;
    const { title, company, start_date, end_date, description } = req.body;
    try {
        const query = `
            INSERT INTO backend.educator_experiences (user_id, title, company, start_date, end_date, description)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *;
        `;
        const result = await db.query(query, [userId, title, company, start_date, end_date, description]);
        res.status(201).json({ message: "Experience added.", experience: result.rows[0] });
    } catch (error) {
        res.status(500).json({ message: "Error adding experience." });
    }
};

// Add a new skill
exports.addSkill = async (req, res) => {
    const userId = req.user.id;
    const { skill_name, proficiency_level } = req.body;
    try {
        const query = `
            INSERT INTO backend.educator_skills (user_id, skill_name, proficiency_level)
            VALUES ($1, $2)
            ON CONFLICT (user_id, skill_name) DO UPDATE SET proficiency_level = EXCLUDED.proficiency_level
            RETURNING *;
        `;
        const result = await db.query(query, [userId, skill_name, proficiency_level]);
        res.status(201).json({ message: "Skill added/updated.", skill: result.rows[0] });
    } catch (error) {
        res.status(500).json({ message: "Error adding skill." });
    }
};

// ... You would also add functions for updateExperience, deleteExperience, deleteSkill ...
