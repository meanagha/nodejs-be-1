// src/controllers/courseController.js
const db = require("../../config/db");


// Create a new Course
exports.createCourse = async (req, res) => {
  const { title, description, educator_id } = req.body;
  try {
    const result = await db.query(
      "INSERT INTO backend.courses (title, description, educator_id) VALUES ($1, $2, $3) RETURNING *",
      [title, description, educator_id]
    );
    res.status(201).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new Section (Requires course_id)
exports.createSection = async (req, res) => {
  const { name, description, course_id } = req.body;
  try {
    const result = await db.query(
      "INSERT INTO backend.sections (name, description, course_id) VALUES ($1, $2, $3) RETURNING *",
      [name, description, course_id]
    );
    res.status(201).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSectionsByCourse = async (req, res) => {
  const { courseId } = req.params;
  try {
    const result = await db.query(
      "SELECT * FROM backend.sections WHERE course_id = $1",
      [courseId]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createTopic = async (req, res) => {
  const { title, content, section_id } = req.body;
  try {
    const result = await db.query(
      "INSERT INTO backend.topics (title, content, section_id) VALUES ($1, $2, $3) RETURNING *",
      [title, content, section_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createCourseware = async (req, res) => {
  const { title, type, url, topic_id } = req.body;
  try {
    const result = await db.query(
      "INSERT INTO backend.courseware (title, type, url, topic_id) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, type, url, topic_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getCoursewareByTopic = async (req, res) => {
  const { topicId } = req.params;
  try {
    const result = await db.query(
      "SELECT * FROM backend.courseware WHERE topic_id = $1",
      [topicId]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createBatch = async (req, res) => {
    const { name, start_date, end_date, educator_id, course_id } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO backend.batches (name, start_date, end_date, educator_id, course_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [name, start_date, end_date, educator_id, course_id]
        );
        res.status(201).json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createAssignment = async (req, res) => {
    const { title, description, due_date, batch_id, educator_id } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO backend.assignments (title, description, due_date, batch_id, educator_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title, description, due_date, batch_id, educator_id]
        );
        res.status(201).json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.postDoubt = async (req, res) => {
    const { question, user_id, courseware_id } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO backend.doubts (question, user_id, courseware_id) VALUES ($1, $2, $3) RETURNING *',
            [question, user_id, courseware_id]
        );
        res.status(201).json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

