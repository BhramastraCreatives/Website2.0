// Monthly packages and checkout add-ons. Prices are in INR.

export const PACKAGES = {
  launch: {
    id: 'launch',
    name: 'Launch',
    price: 24999,
    features: ['Brand refresh and style guide', '12 social media posts', 'One landing page', 'Monthly report'],
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    price: 49999,
    popular: true,
    features: ['Everything in Launch', '8 reels and 20 posts', 'Meta and Google ads management', 'Weekly optimisation calls'],
  },
  dominate: {
    id: 'dominate',
    name: 'Dominate',
    price: 99999,
    features: ['Everything in Growth', 'Video production shoots', 'SEO and funnel building', 'Dedicated strategist'],
  },
};

// Order bump offered on the checkout page.
export const ORDER_BUMP = {
  label: 'Brand audit & competitor report',
  price: 4999,
  wasPrice: 9999,
};

// One-click upsell offered after payment.
export const UPSELL = {
  label: '10-reel content pack',
  price: 9999,
  wasPrice: 19999,
};
