const LocalStrategy = require("passport-local").Strategy; //login

const JwtStrategy = require("passport-jwt").Strategy; //verify
const ExtractJwt = require("passport-jwt").ExtractJwt; //verify

const bcrypt = require("bcrypt");
const db = require("../config/db");

const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.SECRET_KEY
};


// --- Passport Local Strategy Configuration (for Login) ---
module.exports = function (passport) {
  passport.use(
    new LocalStrategy(
      {
        usernameField: "email",
        passwordField: "password",
      },
      async (email, password, done) => {
        try {
          const user = await findUserByCredentials(email, password);
          console.log(user.verified)
          if (user) {
            if(user.verified == 'true'){
              console.log("uuuuuu")
              return done(null, user, { message: "Logged In Successfully" }); //(err, user, info)//success means send user in middle
            }else{
              console.log("whyy")
               return done(null, false, { message: "email verification is pending!!" }); //(err, false, info)//error throw means send false in middle
            }            
          } else {
            // If findUser returns null, authentication failed
            return done(null, false, { message: "Invalid credentials" });
          }
        } catch (error) {
          return done(error);
        }
      }
    )
  ); //this method always tells that wether user's creditials are correct or not CREDENTIALS-(YES/NO) plus USER{}

  passport.use(
    new JwtStrategy(jwtOptions, async (decoded, done) => {
      try {
        // Use the specific function for ID lookup
        const user = await findUserById(decoded.id);
        if (user) {
          return done(null, user); //USER{}
        } else {
          return done(null, false);
        }
      } catch (error) {
        return done(error, false);
      }
    })
  );
};

// Function used by JWT strategy (needs only ID, token is already verified)
const findUserById = async (id) => {
  const result = await db.query(
    "SELECT * FROM backend.users WHERE id = $1",
    [id]
  );
  if (result.rowCount > 0) {
    return result.rows[0]; // Return full user object
  }
  return null;
};

// Function used by LOCAL strategy (needs email and password for comparison)
const findUserByCredentials = async (email, password) => {
  const existingUser = await db.query(
    "SELECT * FROM backend.users WHERE email = $1",
    [email]
  );

  if (existingUser.rowCount > 0) {
    var passwordIsValid = bcrypt.compareSync(
      password,
      existingUser.rows[0].password_hash
    );

    if (passwordIsValid) {
      // Return the entire user object if valid
      return existingUser.rows[0];
    }
  }
  // Return null or false if not valid
  return null;
};
