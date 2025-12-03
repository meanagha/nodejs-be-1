// routes/resumeRoutes.js
const express = require("express");
const router = express.Router();
const resumeController = require("./resumeController");

module.exports = function (passport) {
  
  const authenticateJwt = passport.authenticate("jwt", { session: false });
  // You should also add isEducator middleware here for all routes

  // Get the full structured resume (experiences and skills)
  router.get("/resu", authenticateJwt, resumeController.getFullResume);

  // Add a new experience entry
  router.post("/resu-experience", authenticateJwt, resumeController.addExperience);

  // Add a new skill entry (uses upsert logic)
  router.post("/resu-skill", authenticateJwt, resumeController.addSkill);

  return router;
};
