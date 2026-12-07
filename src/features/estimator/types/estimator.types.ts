export type EstimateItemCategory = 'Materials' | 'Labor'

export interface EstimateLineItem {
  id: string
  name: string
  category: EstimateItemCategory
  quantity: number
  unit: string
  unitPrice: number
}

export interface UpsellSuggestion {
  id: string
  title: string
  description: string
  category: EstimateItemCategory
  price: number
}

export interface EstimatePreset {
  id: string
  serviceId: string
  serviceLabel: string
  photoUrl: string
  scopeDescription: string
  dimensions: string
  markupPercent: number
  lineItems: EstimateLineItem[]
  upsells: UpsellSuggestion[]
}
