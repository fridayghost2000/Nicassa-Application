export interface DateOption {
  id: string
  dayName: string
  dayNumber: string
  month: string
  fullLabel: string
}

export interface ScheduledVisit {
  id: string
  serviceTitle: string
  dateLabel: string
  timeSlot: string
  customerName: string
  customerPhone: string
  address: string
}
