import {
  AirplaneTilt, ArrowsLeftRight, Baby, Bank, Basket, Briefcase, Buildings, CalendarCheck, Car, CashRegister, ChatText, Coins,
  Cow, CreditCard, DeviceMobile, FirstAidKit, Globe, GraduationCap, HandHeart, Handshake, Heartbeat, Money, PiggyBank, Plant,
  Receipt, ShieldCheck, Siren, SolarPanel, Storefront, Student, TrendUp, Truck, UserCircle, Users, UsersThree, Vault, Wallet,
  type Icon,
} from '@phosphor-icons/react'
import type { products } from '../../data/products'

export type ProductGroup = keyof typeof products

/**
 * One icon per product, each used once across the whole catalogue (tests/unit/icons.test.ts).
 * A product added to src/data later falls back to a keyword rule, then to its group's icon.
 */
export const productIcons: Record<string, Icon> = {
  // Savings
  'Personal Savings': UserCircle,
  'Taifa Junior': Baby,
  "Eagle's Account": Student, // students in colleges and secondary schools
  'Taifa Biashara': Storefront,
  'Taifa Chama': UsersThree,
  Holiday: AirplaneTilt,
  'Fixed Deposit': Vault,
  Mshahara: Money,
  Joint: Users,
  'Institution/Company': Buildings,
  'Taifa Piggy Bank': PiggyBank,
  // Loans
  'Personal Development': TrendUp,
  Biashara: Basket, // trading stock and working capital
  'Mama Malaika': HandHeart,
  'School Fees': GraduationCap,
  Emergency: Siren,
  Salary: Coins,
  'Asset Financing': Truck, // vehicles, school buses, equipment
  'Small and Micro Credit': Plant, // small enterprises that grow
  'Solar and green energy (GIZ)': SolarPanel,
  // Insurance
  Business: Briefcase,
  'Personal Accident': FirstAidKit,
  Livestock: Cow,
  'Motor (private and commercial)': Car,
  'Insurance premium financing': CalendarCheck, // premium paid in instalments
  // Digital and other services
  'M-Taifa *475#': DeviceMobile,
  'Paybill 930642': Wallet,
  'Internet banking': Globe,
  'Visa ATM cards': CreditCard,
  'Agency banking': Handshake,
  'Cheque books': Receipt,
  'Settlement tills': CashRegister,
  'Pesalink and transfers': ArrowsLeftRight,
  'Kilimo Text': ChatText,
}

const iconRules: [RegExp, Icon][] = [
  [/junior|child/i, Baby], [/piggy/i, PiggyBank], [/school/i, GraduationCap], [/chama|group/i, UsersThree], [/joint/i, Users],
  [/salary|mshahara/i, Money], [/motor|car/i, Car], [/card/i, CreditCard], [/insur/i, ShieldCheck], [/mobile|ussd/i, DeviceMobile],
]
const groupIcon: Record<ProductGroup, Icon> = { savings: Bank, loans: Coins, insurance: ShieldCheck, digital: DeviceMobile }

export const iconFor = (name: string, g: ProductGroup): Icon =>
  productIcons[name] ?? iconRules.find(([re]) => re.test(name))?.[1] ?? groupIcon[g] ?? Heartbeat
