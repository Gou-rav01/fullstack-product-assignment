const Joi = require('joi');

const createProductSchema = Joi.object({
  name: Joi.string().trim().min(1).max(200).required(),
  description: Joi.string().trim().max(2000).allow('').default(''),
  price: Joi.number().min(0).required(),
  category: Joi.string().trim().min(1).max(100).required(),
  stock: Joi.number().integer().min(0).default(0),
  sku: Joi.string().trim().max(100).allow('', null),
  imageUrl: Joi.string().uri().allow('', null).default(''),
  isActive: Joi.boolean().default(true),
});

const updateProductSchema = Joi.object({
  name: Joi.string().trim().min(1).max(200),
  description: Joi.string().trim().max(2000).allow(''),
  price: Joi.number().min(0),
  category: Joi.string().trim().min(1).max(100),
  stock: Joi.number().integer().min(0),
  sku: Joi.string().trim().max(100).allow('', null),
  imageUrl: Joi.string().uri().allow('', null),
  isActive: Joi.boolean(),
}).min(1);

module.exports = { createProductSchema, updateProductSchema };
