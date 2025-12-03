const Joi = require("joi");

const schema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")).required(),
  email: Joi.string()
    .email({
      minDomainSegments: 2,
      tlds: { allow: ["com", "net", "org", "co", "io", "dev"] },
    }) // Customize allowed TLDs
    .required()
    .messages({
      "string.email": "Please provide a valid email address.",
      "string.empty": "Email cannot be empty.",
      "any.required": "Email is required.",
    }),
  confirm_password: Joi.valid(Joi.ref("password")).required().messages({
    "any.only": "Password and Confirm Password must match",
  }),
  mobile: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required()
    .messages({
      "string.pattern.base": "Enter valid 10-digit mobile number",
    }),
  role: Joi.string()
    .valid("student", "educator", "admin") // Only allows these specific strings   
});

module.exports = schema;
