// Payment QR formats of "Pay with QR" in the app (Trevvy T05-T07, T21), one per
// settlement currency. `tested` only after a scan with a real bank app was
// recorded (IPS: owner, 2026-12-03); the others are built to their published
// specifications and still being tested (T21 manual check).
// No imports: tests load this file with Node type stripping.

export type PaymentQrStandardKey = 'ips' | 'epc' | 'spayd' | 'zbp' | 'swiss'

export interface PaymentQrStandard {
  key: PaymentQrStandardKey
  currency: 'RSD' | 'EUR' | 'CZK' | 'PLN' | 'CHF'
  /** Name of the format; the same in every language. */
  name: string
  status: 'tested' | 'testing'
}

export const PAYMENT_QR_STANDARDS: readonly PaymentQrStandard[] = [
  { key: 'ips', currency: 'RSD', name: 'NBS IPS QR', status: 'tested' },
  { key: 'epc', currency: 'EUR', name: 'EPC QR (GiroCode)', status: 'testing' },
  { key: 'spayd', currency: 'CZK', name: 'QR Platba (SPAYD)', status: 'testing' },
  { key: 'zbp', currency: 'PLN', name: 'ZBP 2D', status: 'testing' },
  { key: 'swiss', currency: 'CHF', name: 'Swiss QR-bill', status: 'testing' },
]
