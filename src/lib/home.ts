import { products } from '../data/products'

// Which products from src/data/products the Home page suggests. Only names that exist there;
// tests/unit/home.test.ts fails if a name drifts from the data.
export type ProductRef = { group: keyof typeof products; name: string }

export type SeasonKey = 'planting' | 'school' | 'harvest' | 'business' | 'festive'
export const seasons: { key: SeasonKey; products: ProductRef[] }[] = [
  {
    key: 'planting',
    products: [
      { group: 'loans', name: 'Small and Micro Credit' },
      { group: 'loans', name: 'Personal Development' },
      { group: 'digital', name: 'Kilimo Text' },
    ],
  },
  {
    key: 'school',
    products: [
      { group: 'loans', name: 'School Fees' },
      { group: 'savings', name: 'Taifa Junior' },
      { group: 'savings', name: 'Taifa Piggy Bank' },
    ],
  },
  {
    key: 'harvest',
    products: [
      { group: 'savings', name: 'Fixed Deposit' },
      { group: 'savings', name: 'Personal Savings' },
      { group: 'insurance', name: 'Livestock' },
    ],
  },
  {
    key: 'business',
    products: [
      { group: 'savings', name: 'Taifa Biashara' },
      { group: 'savings', name: "Eagle's Account" },
      { group: 'loans', name: 'Biashara' },
    ],
  },
  {
    key: 'festive',
    products: [
      { group: 'savings', name: 'Holiday' },
      { group: 'digital', name: 'Paybill 930642' },
      { group: 'savings', name: 'Taifa Piggy Bank' },
    ],
  },
]

export type AudienceKey = 'farmers' | 'tea' | 'dairy' | 'schools' | 'matatus' | 'business'
export const audiences: { key: AudienceKey; products: ProductRef[] }[] = [
  {
    key: 'farmers',
    products: [
      { group: 'loans', name: 'Small and Micro Credit' },
      { group: 'loans', name: 'Solar and green energy (GIZ)' },
      { group: 'digital', name: 'Kilimo Text' },
    ],
  },
  {
    key: 'tea',
    products: [
      { group: 'loans', name: 'Personal Development' },
      { group: 'savings', name: 'Fixed Deposit' },
    ],
  },
  {
    key: 'dairy',
    products: [
      { group: 'insurance', name: 'Livestock' },
      { group: 'loans', name: 'Asset Financing' },
    ],
  },
  {
    key: 'schools',
    products: [
      { group: 'savings', name: 'Institution/Company' },
      { group: 'loans', name: 'School Fees' },
    ],
  },
  {
    key: 'matatus',
    products: [
      { group: 'loans', name: 'Asset Financing' },
      { group: 'insurance', name: 'Motor (private and commercial)' },
    ],
  },
  {
    key: 'business',
    products: [
      { group: 'savings', name: 'Taifa Biashara' },
      { group: 'loans', name: 'Biashara' },
      { group: 'digital', name: 'Settlement tills' },
    ],
  },
]
