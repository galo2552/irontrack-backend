import Joi from "joi";

const validDays = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];

export const createRoutineSchema = Joi.object({
  userId: Joi.number().integer().positive().required(),
  exerciseId: Joi.number().integer().positive().required(),
  day: Joi.string()
    .valid(...validDays)
    .required(),
  sets: Joi.number().integer().min(1).required(),
  reps: Joi.number().integer().min(1).required(),
  weight: Joi.number().min(0).required(),
  assignMode: Joi.string().valid("single", "all").default("single"),
  week: Joi.number().integer().min(1).max(4).default(1),
  autoProgress: Joi.boolean().default(false),
  progReps: Joi.number().integer().min(0).default(0),
  progWeight: Joi.number().min(0).default(0),
  progWeightType: Joi.string().valid("kg", "%").default("kg"),
});

export const updateRoutineSchema = Joi.object({
  exerciseId: Joi.number().integer().positive(),
  day: Joi.string().valid(...validDays),
  sets: Joi.number().integer().min(1),
  reps: Joi.number().integer().min(1),
  weight: Joi.number().min(0),
}).min(1);

export const progressSchema = Joi.object({
  completed: Joi.boolean(),
  actualWeight: Joi.number().min(0).allow(null),
}).min(1);

export const duplicateDaySchema = Joi.object({
  userId: Joi.number().integer().positive().required(),
  week: Joi.number().integer().min(1).max(4).required(),
  fromDay: Joi.string()
    .valid(...validDays)
    .required(),
  toDay: Joi.string()
    .valid(...validDays)
    .required(),
});