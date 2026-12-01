// Formats a number as Indian rupees, e.g. 24999 -> "₹24,999".
export const inr = (n) => '₹' + n.toLocaleString('en-IN');
