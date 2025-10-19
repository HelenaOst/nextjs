import Joi from "joi";

export const carValidator = Joi.object({
    brand: Joi.string()
        .pattern(new RegExp('^[a-zA-Zа-яА-ЯёЁіІїЇєЄҐґ\\s]{1,20}$')) // додав \s для пробілів
        .required()
        .messages({
            "string.pattern.base": "Only characters allowed",
            "string.empty": "Brand is required",
            "any.required": "Brand is required",
            "string.max": "Brand must be less than 20 characters",
            "string.min": "Brand must be at least 1 character",
        }),
    year: Joi.number()
        .integer()
        .min(1990)
        .max(2024)
        .required()
        .messages({
            "number.base": "Year must be a number",
            "number.max": "Year must be less than or equal to 2024",
            "number.min": "Year must be at least 1990",
            "any.required": "Year is required",
        }),
    price: Joi.number()
        .min(0)
        .max(1000000)
        .required()
        .messages({
            "number.base": "Price must be a number",
            "number.max": "Price must be less than or equal to 1000000",
            "number.min": "Price must be at least 0",
            "any.required": "Price is required",
        }),
});