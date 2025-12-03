// controllers/educatorProfileController.js
const db = require("../../config/db");

// GET Educator Profile
exports.getEducatorProfile = async (req, res) => {
    try {
        // Fetch base user data (email, role) from users table 
        const userData = await db.query(
            "SELECT username, email, mobile, role FROM backend.users WHERE id = $1",
            [req.user.id]
        );

        if (userData.rows.length === 0) {
            return res.status(404).json({ message: "Educator not found." });
        }

        // Fetch specific educator profile data from the educators table
        const profileData = await db.query(
            "SELECT * FROM backend.educators WHERE user_id = $1",
            [req.user.id]
        );

        res.status(200).json({
            user_info: userData.rows[0],
            profile: profileData.rows[0] || {}
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error retrieving educator profile." });
    }
};

// PUT/UPSERT Educator Profile (Handles updates and initial creation)
exports.upsertEducatorProfile = async (req, res) => {
    try {
        const { first_name, last_name, professional_title, bio, qualifications, resume_url } = req.body;
        const userId = req.user.id; 

        // The UPSERT Query using ON CONFLICT
        const query = `
            INSERT INTO backend.educators (user_id, first_name, last_name, professional_title, bio, qualifications, resume_url)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            ON CONFLICT (user_id)
            DO UPDATE SET
                first_name = COALESCE(EXCLUDED.first_name, backend.educators.first_name),
                last_name = COALESCE(EXCLUDED.last_name, backend.educators.last_name),
                professional_title = COALESCE(EXCLUDED.professional_title, backend.educators.professional_title),
                bio = COALESCE(EXCLUDED.bio, backend.educators.bio),
                qualifications = COALESCE(EXCLUDED.qualifications, backend.educators.qualifications),
                resume_url = COALESCE(EXCLUDED.resume_url, backend.educators.resume_url),
                updated_at = CURRENT_TIMESTAMP
            RETURNING *;
        `;
        // COALESCE ensures that if a field isn't provided in the PUT request, the existing DB value is kept.

        const values = [userId, first_name, last_name, professional_title, bio, qualifications, resume_url];
        
        const result = await db.query(query, values);
        res.status(200).json({ 
            message: "Educator profile updated successfully",
            profile: result.rows 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error updating educator profile." });
    }
};
