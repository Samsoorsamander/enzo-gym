/**
 * SAMPLE DEMO membership plans — prices are illustrative only.
 * Customize titles, prices, and benefits per client.
 */
export const membershipPlans = [
  {
    id: "starter",
    titleKey: "membership.plans.starter.title",
    priceKey: "membership.plans.starter.price",
    periodKey: "membership.plans.starter.period",
    durationKey: "membership.plans.starter.duration",
    benefitsKey: "membership.plans.starter.benefits",
    ctaKey: "membership.plans.starter.cta",
    featured: false,
  },
  {
    id: "pro",
    titleKey: "membership.plans.pro.title",
    priceKey: "membership.plans.pro.price",
    periodKey: "membership.plans.pro.period",
    durationKey: "membership.plans.pro.duration",
    benefitsKey: "membership.plans.pro.benefits",
    ctaKey: "membership.plans.pro.cta",
    featured: true,
  },
  {
    id: "elite",
    titleKey: "membership.plans.elite.title",
    priceKey: "membership.plans.elite.price",
    periodKey: "membership.plans.elite.period",
    durationKey: "membership.plans.elite.duration",
    benefitsKey: "membership.plans.elite.benefits",
    ctaKey: "membership.plans.elite.cta",
    featured: false,
  },
] as const;
