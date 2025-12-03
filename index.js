const express = require("express");
const app = express();

const bodyParser = require("body-parser");//req.body // parses form data - req.body
app.use(bodyParser.json());
require("dotenv").config();

const errorHandler = require("./middleware/errorhandler"); 

const passport = require('passport'); 

require('./utility/passport-login')(passport);// passport instance transfer to pass-login.js file 

let allRoutes = require("./routes/routes")(passport);
app.use('/api', allRoutes)

app.use(passport.initialize());
// app.use(passport.session()); // Only if you are using session-based login

app.all('/*path', (req, res) => { // 'path' can be any name
  res.status(404).send('404 Not Found');
});
app.use(errorHandler);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

