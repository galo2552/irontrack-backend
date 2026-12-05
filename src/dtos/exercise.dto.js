import Joi from "joi";

export const exerciseSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
});