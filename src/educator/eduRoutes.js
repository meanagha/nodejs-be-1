// routes/educatorRoutes.js
const express = require("express");
const router = express.Router();
const educatorController = require("./educatorController");

module.exports = function (passport) {
  
  const authenticateJwt = passport.authenticate("jwt", { session: false });

  // Route to get educator profile
  router.get(
    "/edu-profile", 
    authenticateJwt, 
    // You should add an isEducator role middleware here too
    educatorController.getEducatorProfile
  );

  // Route to update/upsert educator profile
  router.put(
    "/edu-profile", 
    authenticateJwt, 
    // You should add an isEducator role middleware here too
    educatorController.upsertEducatorProfile
  );

  return router;
};
