// routes/educatorRoutes.js
const express = require("express");
const router = express.Router();
const {
  createCourse,
  createSection,
  getSectionsByCourse,
  createTopic,
  createCourseware,
  getCoursewareByTopic,
  createBatch,
  createAssignment,
  postDoubt,
} = require("./courseController"); // <-- Check this path

module.exports = function (passport) {
  const authenticateJwt = passport.authenticate("jwt", { session: false });

  router.post("/courses", authenticateJwt, createCourse);
  router.post("/sections", authenticateJwt, createSection);
  router.get("/sections/:courseId", authenticateJwt, getSectionsByCourse);
  router.post("/topics", authenticateJwt, createTopic);
  router.post("/courseware", authenticateJwt, createCourseware);
  router.get("/courseware/:topicId", authenticateJwt, getCoursewareByTopic);
  router.post("/batches", authenticateJwt, createBatch);
  router.post("/assignments", authenticateJwt, createAssignment);
  router.post("/doubts", authenticateJwt, postDoubt);

  return router;
};
