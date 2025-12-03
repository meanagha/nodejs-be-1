// controllers/studentProfileController.js
const db = require("../../config/db");

exports.getStudentProfile = async (req, res) => {
  try {
    // We already have req.user from the JWT authentication middleware
    const existingUser = await db.query(
      "SELECT username, email, mobile, role FROM backend.users WHERE email = $1",
      [req.user.email]
    );

    if (existingUser.rows.length === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({
      user: existingUser.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error retrieving profile." });
  }
};

// Controller function to PUT/UPSERT the student profile
exports.upsertStudentProfile = async (req, res) => {
  try {
    // Data is coming from req.body after potential Joi validation
    const { first_name, last_name, date_of_birth, profile_picture_url, bio } = req.body;
    
    // The user ID comes from the authenticated token payload
    const userId = req.user.id; 

    const query = `
      INSERT INTO backend.student_profiles (user_id, first_name, last_name, date_of_birth, profile_picture_url, bio)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (user_id)
      DO UPDATE SET
          first_name = EXCLUDED.first_name,
          last_name = EXCLUDED.last_name,
          date_of_birth = EXCLUDED.date_of_birth,
          profile_picture_url = EXCLUDED.profile_picture_url,
          bio = EXCLUDED.bio,
          updated_at = CURRENT_TIMESTAMP
      RETURNING *;
    `;

    const values = [userId, first_name, last_name, date_of_birth, profile_picture_url, bio];
    
    const result = await db.query(query, values);
    res.status(200).json({ 
        message: "Profile updated successfully",
        profile: result.rows[0] 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error updating profile." });
  }
};
