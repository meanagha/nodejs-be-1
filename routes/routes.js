const express = require("express");
const router = express.Router();

const jwt = require("jsonwebtoken");
const db = require("../config/db");

const { authorize } = require("../middleware/accesscontrol");
const sendMail = require("../config/email");

module.exports = function (passport) {
  const authRoutes = require("./auth")(passport);
  const studRoutes = require("../src/student/studRoute")(passport);
  const eduRoutes = require("../src/educator/eduRoutes")(passport);
  const resRoutes = require("../src/resume/resumeRoutes")(passport);
  const courseRoutes = require("../src/course/courseRoutes")(passport);

  router.use("/auth", authRoutes);
  router.use("/student", studRoutes);
  router.use("/educator", eduRoutes);
  router.use("/resume", resRoutes);
  router.use("/", courseRoutes);

  router.get("/status", (req, res) => {
    res.json({
      status: "Running",
      timestamp: new Date().toISOString(),
    });
  });

  router.get(
    "/profile",
    passport.authenticate("jwt", { session: false }),
    (req, res) => {
      res.json({
        message: "Welcome to your protected profile!",
        id: req.user.id,
        username: req.user.username,
        email: req.user.email,
        data_verified: req.user.verified, // Example of using data from the DB lookup
      });
    }
  );

  router.get(
    "/",
    passport.authenticate("jwt", { session: false }),
    authorize(["delete"]), //"create", "read", "update", "delete"] //meaning this route allow only delete permission / this route allow only delete.
    async (req, res) => {
      //but i am user i dont have delete perissmion
      try {
        const pageSize = 10;
        const pageNumber = req.query.page || 1;
        const offset = (pageNumber - 1) * pageSize;
        const result = await db.query("SELECT * FROM backend.users");
        res.json(result.rows);
      } catch (error) {
        res.status(500).send("Error fetching data");
      }
    }
  );

  router.get("/confirmation/:email/:token", async (req, res) => {
    jwt.verify(
      req.params.token,
      process.env.SECRET_KEY,
      async function (err, decoded) {
        if (err) {
          res.send(
            "Email verification failed, possibly the link is invalid or expired"
          );
        } else {
          let data = await db.query(
            "UPDATE backend.users SET verified = $1 where email= $2",
            ["true", decoded.data]
          );
          res.send("Email verifified successfully");
        }
      }
    );
  });

  router.post("/resend-verification", async (req, res) => {
    // Assuming the user provides their email in the request body
    const { email } = req.body;

    // 1. Find the user in the database
    const userQuery =
      "SELECT id, email, verified FROM backend.users WHERE email = $1";
    const { rows } = await db.query(userQuery, [email]);
    const user = rows[0];
    console.log("user..", user);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (user.verified == "true") {
      return res
        .status(400)
        .json({ message: "This account is already verified." });
    }

    // 2. Generate a new token and update the database (or the tokens table)
    const newToken = jwt.sign(
      {
        data: email,
      },
      process.env.SECRET_KEY,
      { expiresIn: "30m" }
    );

    const flag = await sendMail(req, user.username, user.email, newToken);

    if (flag) {
      res.status(200).json({
        message: "A new verification link has been sent to your email address.",
      });
    } else {
      res.status(201).json({ message: "Error while sending new link" });
    }
  });

  return router;
};
