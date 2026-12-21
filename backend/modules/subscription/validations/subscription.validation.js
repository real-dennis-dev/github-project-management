const Joi = require("joi");

/**
 * Subscription & Plan Validation Schemas
 *
 * Enum values mirror database/003-subscription_migration.sql.
 */

const subscriptionStatus = [
  "active",
  "inactive",
  "past_due",
  "canceled",
  "trialing",
  "expired",
];

const subscriptionInterval = [
  "daily",
  "weekly",
  "monthly",
  "quarterly",
  "yearly",
];

const planType = ["free", "basic", "pro", "enterprise", "custom"];

const billingCycle = ["monthly", "yearly", "quarterly"];

const subscriptionSchemas = {
  // GET /subscriptions query parameters
  getSubscriptions: Joi.object({
    status: Joi.string().valid(...subscriptionStatus),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(20),
    sortBy: Joi.string()
      .valid("created_at", "updated_at", "status", "current_period_end")
      .default("created_at"),
    sortOrder: Joi.string().valid("ASC", "DESC").default("DESC"),
  }),

  // POST /subscriptions
  createSubscription: Joi.object({
    plan_id: Joi.string().uuid().required(),
    interval: Joi.string().valid(...subscriptionInterval).default("monthly"),
    trial_days: Joi.number().integer().min(0).max(365),
    payment_method_id: Joi.string().max(255).allow(null, ""),
    metadata: Joi.object().unknown(true),
  }),

  // PUT /subscriptions/:id
  updateSubscription: Joi.object({
    plan_id: Joi.string().uuid(),
    status: Joi.string().valid(...subscriptionStatus),
    interval: Joi.string().valid(...subscriptionInterval),
    cancel_at_period_end: Joi.boolean(),
    payment_method_id: Joi.string().max(255).allow(null, ""),
    metadata: Joi.object().unknown(true),
  }).min(1),

  // POST /subscriptions/:id/cancel
  cancelSubscription: Joi.object({
    cancel_at_period_end: Joi.boolean().default(true),
    reason: Joi.string().max(500).allow(null, ""),
  }),
};

const planSchemas = {
  // POST /plans
  createPlan: Joi.object({
    name: Joi.string().trim().min(1).max(100).required(),
    description: Joi.string().max(1000).allow(null, ""),
    plan_type: Joi.string().valid(...planType).default("basic"),
    price: Joi.number().min(0).precision(2).default(0),
    billing_cycle: Joi.string().valid(...billingCycle).default("monthly"),
    features: Joi.object().unknown(true),
    limits: Joi.object().unknown(true),
    is_active: Joi.boolean().default(true),
    is_default: Joi.boolean().default(false),
    trial_days: Joi.number().integer().min(0).max(365).default(0),
    sort_order: Joi.number().integer().min(0).default(0),
  }),

  // PUT /plans/:id
  updatePlan: Joi.object({
    name: Joi.string().trim().min(1).max(100),
    description: Joi.string().max(1000).allow(null, ""),
    plan_type: Joi.string().valid(...planType),
    price: Joi.number().min(0).precision(2),
    billing_cycle: Joi.string().valid(...billingCycle),
    features: Joi.object().unknown(true),
    limits: Joi.object().unknown(true),
    is_active: Joi.boolean(),
    is_default: Joi.boolean(),
    trial_days: Joi.number().integer().min(0).max(365),
    sort_order: Joi.number().integer().min(0),
  }).min(1),
};

module.exports = {
  subscriptionSchemas,
  planSchemas,
};
