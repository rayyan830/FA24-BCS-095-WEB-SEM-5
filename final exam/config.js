// config.js - my personal numbers from my roll number FA24-BCS-095
const N = 95;                 // last two digits of the roll number
module.exports = {
  N,
  P: (N % 5) + 8,             // 8 products are seeded
  S: (N % 4) + 4,             // 7 products on one page
  L: (N % 6) + 2              // stock below 7 (but above 0) shows "Low stock"
};
