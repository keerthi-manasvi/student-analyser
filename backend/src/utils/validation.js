import Joi from 'joi';

export const uploadSchema = Joi.object({
  semester: Joi.number().min(1).required(),
  courseCode: Joi.string().required(),
  rows: Joi.array().items(Joi.object({
    rollNo: Joi.string().required(),
    obtainedMarks: Joi.number().min(0).required(),
    maxMarks: Joi.number().min(1).required(),
    component: Joi.string().default('TOTAL')
  })).required()
});
