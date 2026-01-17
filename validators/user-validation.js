import Joi from 'joi';

/**
 * Create User Validation
 */
const createUserSchema = Joi.object({
  fname: Joi.string()
    .min(3)
    .max(50)
    .trim(),

  lname: Joi.string()
    .min(3)
    .max(50)
    .trim(),

  email: Joi.string()
    .email()
    .required()
    .lowercase(),

//   password: Joi.string()
//     .min(8)
//     .max(30)
//     .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])'))
//     .required()
//     .messages({
//       'string.pattern.base':
//         'Password must contain uppercase, lowercase and number'
//     }),

//   phone: Joi.string()
//     .pattern(/^[6-9]\d{9}$/)
//     .optional()
//     .messages({
//       'string.pattern.base': 'Invalid Indian phone number'
//     }),



});

/**
 * Update User Validation
 */
const updateUserSchema = Joi.object({
  fname: Joi.string()
    .min(3)
    .max(50)
    .trim(),

  lname: Joi.string()
    .min(3)
    .max(50)
    .trim(),

  phone: Joi.string()
    .pattern(/^[6-9]\d{9}$/),

  role: Joi.string()
    .valid('admin', 'user', 'manager'),

  is_active: Joi.boolean()
}).min(1); // at least one field required

export default createUserSchema

