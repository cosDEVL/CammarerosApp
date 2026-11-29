const { z } = require('zod');
const { requiredStringValidator, phoneValidator, emailValidator, passwordValidator } = require('./params.validator');

const maitreRegisterFormSchema = z.strictObject({
  name: requiredStringValidator('Name required').max(50),
  lastname: requiredStringValidator('Last Name required').max(50),
  phone: phoneValidator(),
  email: emailValidator(),
  password: passwordValidator()
})

const registerFormSchema = z.strictObject({
  name: requiredStringValidator('Name required').max(50),
  lastname: requiredStringValidator('Last Name required').max(50),
  phone: phoneValidator(),
  email: emailValidator(),
  password: passwordValidator(),
  invite_code: requiredStringValidator('Invite code required')
})

const loginFormSchema = z.strictObject({
  email: emailValidator(),
  password: requiredStringValidator('Password is required')
})

module.exports = { maitreRegisterFormSchema, registerFormSchema, loginFormSchema }