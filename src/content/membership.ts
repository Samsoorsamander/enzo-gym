export const membershipPlans = [
  {
    id: "monthly",
    titleKey: "membership.plans.monthly.title",
    priceKey: "membership.plans.monthly.price",
    periodKey: "membership.plans.monthly.period",
    benefitsKey: "membership.plans.monthly.benefits",
    featured: false,
  },
  {
    id: "three-month",
    titleKey: "membership.plans.threeMonth.title",
    priceKey: "membership.plans.threeMonth.price",
    periodKey: "membership.plans.threeMonth.period",
    benefitsKey: "membership.plans.threeMonth.benefits",
    featured: false,
  },
  {
    id: "six-month",
    titleKey: "membership.plans.sixMonth.title",
    priceKey: "membership.plans.sixMonth.price",
    periodKey: "membership.plans.sixMonth.period",
    benefitsKey: "membership.plans.sixMonth.benefits",
    featured: true,
  },
  {
    id: "annual",
    titleKey: "membership.plans.annual.title",
    priceKey: "membership.plans.annual.price",
    periodKey: "membership.plans.annual.period",
    benefitsKey: "membership.plans.annual.benefits",
    featured: false,
  },
] as const;
