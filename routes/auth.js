const express = require("express");
const router = express.Router();

const jwt = require("jsonwebtoken");
const db = require("../config/db");
const schema = require("../utility/validation");
const bcrypt = require("bcrypt");

const sendMail = require("../config/email");

module.exports = function (passport) {
  router.post("/register", async (req, res) => {
    const { username, email, password, mobile, role } = req.body;
    const { error, value } = schema.validate(req.body);

    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    } else {
      try {
        const existingUser = await db.query(
          "SELECT * FROM backend.users WHERE email = $1 OR username = $2 OR mobile = $3",
          [email, username, mobile]
        );

        if (existingUser.rowCount > 0) {
          return res.status(409).json({
            message: "Email or Username or Mobile already registered",
          });
        }

        // 3. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. token create
         const token = jwt.sign(
            {
              data: email,
            },
            process.env.SECRET_KEY,
            { expiresIn: "30m" }
          );

        // 5. Create new user
        let result = await db.query(
          `INSERT INTO backend.users
        ("username", "email", "password_hash","mobile","role","token") 
        VALUES ($1, $2, $3, $4, $5,$6)`,
          [username, email, hashedPassword, mobile, role,token]
        );

        if (result.rowCount > 0) {//if insert into db then    
          const flag = await sendMail(req, username, email, token);
          if (flag) {
            res.status(201).json({ message: "User registered successfully" });
          } else {
            res.status(201).json({ message: "User not registered" });
          }
        }
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
      }
    }
  });

  router.post("/login", (req, res, next) => {
    passport.authenticate("local", { session: false }, (err, user, info) => {
      if (err || !user) {
        return res.status(401).json({
          message: info ? info.message : "Login failed",
          user: user,
        });
      }
      req.login(user, { session: false }, (err) => {
        if (err) {
          res.send(err);
        }
        // Generate the JWT token
        const token = jwt.sign(
          { id: user.id, email: user.email },
          process.env.SECRET_KEY,
          { expiresIn: "1h" }
        );
        console.log("process.env.SECRET_KEY", process.env.SECRET_KEY);
        return res.json({ message: "Login successful", token: token });
      });
    })(req, res, next);
  });

  // router.post("/login", async (req, res) => {
  //   const { email, password } = req.body;
  //   const existingUser = await db.query(
  //     "SELECT * FROM backend.users WHERE email = $1",
  //     [email]
  //   );

  //   if (existingUser.rowCount > 0) {
  //     var passwordIsValid = bcrypt.compareSync(
  //       password,
  //       existingUser.rows[0].password_hash
  //     );

  //     if (!passwordIsValid) {
  //       return res.status(401).send({
  //         accessToken: null,
  //         message: "Invalid Password!",
  //       });
  //     }

  //     const token = jwt.sign({ id: existingUser.rows[0].id }, "SECRET_KEY", {
  //       algorithm: "HS256",
  //       allowInsecureKeySizes: true,
  //       expiresIn: 86400, // 24 hours
  //     });

  //     return res.status(200).json({ token: token });
  //   }
  // });

  return router;
};
