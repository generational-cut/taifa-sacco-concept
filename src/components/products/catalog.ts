import {
  Baby, Bank, Briefcase, Buildings, Car, Coins, CreditCard, DeviceMobile, FirstAidKit, Globe, GraduationCap, HandCoins,
  Heartbeat, Leaf, Lightning, Lock, Money, PiggyBank, ShieldCheck, Storefront, Sun, UsersThree, Cow, ChatText,
  Receipt, UserCircle, Users, ArrowsLeftRight, Wallet, type Icon,
} from '@phosphor-icons/react'
import type { products } from '../../data/products'

export type ProductGroup = keyof typeof products

// Icon by keyword in the product name; anything unmatched gets the group's default.
const iconRules: [RegExp, Icon][] = [
  [/junior/i, Baby], [/piggy/i, PiggyBank], [/eagle/i, Briefcase], [/school/i, GraduationCap], [/biashara|business|micro/i, Storefront],
  [/chama/i, UsersThree], [/joint/i, Users], [/holiday/i, Sun], [/fixed/i, Lock], [/mshahara|salary/i, Money],
  [/institution/i, Buildings], [/development/i, Briefcase], [/malaika/i, HandCoins], [/emergency/i, Lightning],
  [/asset/i, Car], [/solar|green/i, Leaf], [/accident/i, FirstAidKit], [/livestock/i, Cow], [/motor/i, Car],
  [/premium/i, CreditCard], [/personal savings/i, UserCircle],
  // Digital channels
  [/m-taifa|\*475/i, DeviceMobile], [/paybill/i, Wallet], [/internet/i, Globe], [/visa|atm|card/i, CreditCard],
  [/agency/i, Storefront], [/cheque/i, Receipt], [/till/i, Wallet], [/pesalink|transfer/i, ArrowsLeftRight],
  [/kilimo|text/i, ChatText],
]
const groupIcon: Record<ProductGroup, Icon> = { savings: Bank, loans: Coins, insurance: ShieldCheck, digital: DeviceMobile }
export const iconFor = (name: string, g: ProductGroup) => iconRules.find(([re]) => re.test(name))?.[1] ?? groupIcon[g] ?? Heartbeat
