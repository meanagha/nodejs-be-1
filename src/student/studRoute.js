const express = require("express");
const router = express.Router();
const studentController = require("./studentController");

module.exports = function (passport) {

  const authenticateJwt = passport.authenticate("jwt", { session: false });

  // Route to get student profile
  router.get(
    "/stud-profile", 
    authenticateJwt, 
    studentController.getStudentProfile
  );

  // Route to update/upsert student profile
  router.put(
    "/stud-profile", 
    authenticateJwt, 
    studentController.upsertStudentProfile
  );

  return router;
};
