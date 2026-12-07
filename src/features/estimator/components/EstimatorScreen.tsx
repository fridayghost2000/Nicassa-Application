import { useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Camera,
  Check,
  Download,
  Hammer,
  Package,
  Plus,
  Ruler,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { ESTIMATE_PRESETS, MARKUP_OPTIONS } from '../data/estimatorData'
import type {
  EstimateItemCategory,
  EstimateLineItem,
} from '../types/estimator.types'

interface EstimatorScreenProps {
  onBack: () => void
  onOpenSchedule: (serviceId?: string) => void
}

export function EstimatorScreen({
  onBack,
  onOpenSchedule,
}: EstimatorScreenProps) {
  const [presetIndex, setPresetIndex] = useState(0)
  const activePreset = ESTIMATE_PRESETS[presetIndex]

  const [selectedServiceId, setSelectedServiceId] = useState(
    activePreset.serviceId
  )
  const [photoUrl, setPhotoUrl] = useState(activePreset.photoUrl)
  const [scopeDescription, setScopeDescription] = useState(
    activePreset.scopeDescription
  )
  const [dimensions, setDimensions] = useState(activePreset.dimensions)
  const [lineItems, setLineItems] = useState<EstimateLineItem[]>(
    activePreset.lineItems
  )
  const [markupPercent, setMarkupPercent] = useState<number>(
    activePreset.markupPercent
  )
  const [addedUpsellIds, setAddedUpsellIds] = useState<string[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const [showAddForm, setShowAddForm] = useState(false)
  const [newItemName, setNewItemName] = useState('')
  const [newItemCategory, setNewItemCategory] =
    useState<EstimateItemCategory>('Materials')
  const [newItemQty, setNewItemQty] = useState('1')
  const [newItemPrice, setNewItemPrice] = useState('')

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const { materialsTotal, laborTotal, markupAmount, grandTotal } =
    useMemo(() => {
      const mat = lineItems
        .filter((i) => i.category === 'Materials')
        .reduce((sum, i) => sum + i.quantity * i.unitPrice, 0)
      const lab = lineItems
        .filter((i) => i.category === 'Labor')
        .reduce((sum, i) => sum + i.quantity * i.unitPrice, 0)
      const sub = mat + lab
      const markup = sub * (markupPercent / 100)
      return {
        materialsTotal: mat,
        laborTotal: lab,
        markupAmount: markup,
        grandTotal: sub + markup,
      }
    }, [lineItems, markupPercent])

  function applyPreset(index: number, animate = true) {
    const next = ESTIMATE_PRESETS[index]
    setPresetIndex(index)
    setSelectedServiceId(next.serviceId)
    setPhotoUrl(next.photoUrl)
    setScopeDescription(next.scopeDescription)
    setDimensions(next.dimensions)
    setMarkupPercent(next.markupPercent)
    setAddedUpsellIds([])
    setShowAddForm(false)

    if (!animate) {
      setLineItems(next.lineItems)
      return
    }

    setIsAnalyzing(true)
    window.setTimeout(() => {
      setLineItems(next.lineItems)
      setIsAnalyzing(false)
    }, 1400)
  }

  function handleServiceChange(serviceId: string | null) {
    if (!serviceId) return
    const idx = ESTIMATE_PRESETS.findIndex((p) => p.serviceId === serviceId)
    if (idx !== -1) {
      applyPreset(idx, true)
    }
  }

  function handlePhotoSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const objectUrl = URL.createObjectURL(file)
    setPhotoUrl(objectUrl)
    setIsAnalyzing(true)

    window.setTimeout(() => {
      setLineItems(activePreset.lineItems)
      setAddedUpsellIds([])
      setIsAnalyzing(false)
    }, 1500)

    e.target.value = ''
  }

  function handleGenerateEstimate() {
    setIsAnalyzing(true)
    window.setTimeout(() => {
      setIsAnalyzing(false)
    }, 1300)
  }

  function handleRemoveItem(id: string) {
    setLineItems((prev) => prev.filter((item) => item.id !== id))
  }

  function handleAddCustomItem(e: React.FormEvent) {
    e.preventDefault()
    const qty = Number.parseFloat(newItemQty)
    const price = Number.parseFloat(newItemPrice)
    if (!newItemName.trim() || !Number.isFinite(price) || price <= 0) return

    const item: EstimateLineItem = {
      id: `custom-${Date.now()}`,
      name: newItemName.trim(),
      category: newItemCategory,
      quantity: Number.isFinite(qty) && qty > 0 ? qty : 1,
      unit: newItemCategory === 'Labor' ? 'hrs' : 'unit',
      unitPrice: price,
    }
    setLineItems((prev) => [...prev, item])
    setNewItemName('')
    setNewItemQty('1')
    setNewItemPrice('')
    setShowAddForm(false)
  }

  function handleAddUpsell(upsellId: string) {
    if (addedUpsellIds.includes(upsellId)) return
    const upsell = activePreset.upsells.find((u) => u.id === upsellId)
    if (!upsell) return

    setLineItems((prev) => [
      ...prev,
      {
        id: `upsell-${upsell.id}-${Date.now()}`,
        name: upsell.title,
        category: upsell.category,
        quantity: 1,
        unit: 'addon',
        unitPrice: upsell.price,
      },
    ])
    setAddedUpsellIds((prev) => [...prev, upsellId])
  }

  function handleExportQuoteCsv() {
    const header = 'Item,Category,Quantity,Unit,Unit Price,Line Total\n'
    const rows = lineItems
      .map(
        (i) =>
          `"${i.name.replace(/"/g, '""')}",${i.category},${i.quantity},${
            i.unit
          },${i.unitPrice.toFixed(2)},${(i.quantity * i.unitPrice).toFixed(2)}`
      )
      .join('\n')
    const footer = `\n"Markup (${markupPercent}%)",,,,,${markupAmount.toFixed(
      2
    )}\n"Estimated Total",,,,,${grandTotal.toFixed(2)}`

    const blob = new Blob([header + rows + footer], {
      type: 'text/csv;charset=utf-8;',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `nicassa-estimate-${activePreset.id}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <header className="flex items-center justify-between pt-1">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="-ml-2 rounded-full px-2.5 text-[13px] font-medium text-foreground"
        >
          <ArrowLeft className="size-4 stroke-[1.75]" />
          <span>Back</span>
        </Button>

        <h1 className="text-[16px] font-semibold tracking-tight text-foreground">
          Cost Estimator
        </h1>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={isAnalyzing}
          className="h-8 rounded-full border-black/[0.08] bg-white px-3 text-[11.5px] font-medium text-foreground shadow-2xs hover:bg-white/80"
        >
          <Camera className="size-3.5 text-primary" />
          <span>{isAnalyzing ? 'Analyzing…' : 'Take Photo'}</span>
        </Button>
      </header>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handlePhotoSelected}
        className="hidden"
      />

      {/* Job-Site Photo Capture & AI Scan Frame */}
      <Card className="overflow-hidden rounded-3xl border-black/[0.06] bg-white p-3 shadow-xs">
        <div className="relative h-[184px] overflow-hidden rounded-2xl bg-[#1F2226]">
          <img
            src={photoUrl}
            alt={activePreset.serviceLabel}
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

          {/* Dimensions Pill */}
          <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
            <Ruler className="size-3 text-primary" />
            <span>{dimensions}</span>
          </div>

          {/* Scanning Animation Overlay */}
          {isAnalyzing ? (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px]">
              <div className="relative h-[142px] w-[220px]">
                <span className="absolute top-0 left-0 size-4 rounded-tl-md border-t-2 border-l-2 border-primary" />
                <span className="absolute top-0 right-0 size-4 rounded-tr-md border-t-2 border-r-2 border-primary" />
                <span className="absolute bottom-0 left-0 size-4 rounded-bl-md border-b-2 border-l-2 border-primary" />
                <span className="absolute right-0 bottom-0 size-4 rounded-br-md border-r-2 border-b-2 border-primary" />
                <div className="animate-scan-sweep absolute right-1 left-1 h-0.5 bg-primary shadow-[0_0_12px_3px_rgba(242,107,33,0.85)]" />
              </div>
              <div className="absolute bottom-2.5 flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1 text-[11px] font-medium text-white shadow-sm">
                <Sparkles className="size-3 animate-pulse text-primary" />
                <span>Calculating materials & labor…</span>
              </div>
            </div>
          ) : null}
        </div>

        {/* Service Type & Scope Input */}
        <div className="mt-3 space-y-2.5 px-1">
          <div className="space-y-1">
            <label className="text-[10.5px] font-semibold tracking-wider text-muted-foreground uppercase">
              Project Type
            </label>
            <Select
              value={selectedServiceId}
              onValueChange={handleServiceChange}
            >
              <SelectTrigger className="h-9 w-full rounded-xl border-black/10 bg-[#F7F6F3] px-3 text-[12.5px] font-medium text-foreground shadow-none focus-visible:border-primary focus-visible:ring-0 data-[size=default]:h-9">
                <SelectValue placeholder="Select project type">
                  {activePreset.serviceLabel}
                </SelectValue>
              </SelectTrigger>
              <SelectContent
                alignItemWithTrigger={false}
                className="rounded-2xl border border-black/[0.06] bg-white p-1 shadow-lg"
              >
                {ESTIMATE_PRESETS.map((preset) => (
                  <SelectItem
                    key={preset.serviceId}
                    value={preset.serviceId}
                    className="rounded-xl text-[12.5px] font-medium"
                  >
                    {preset.serviceLabel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <label className="text-[10.5px] font-semibold tracking-wider text-muted-foreground uppercase">
              Describe Scope of Work
            </label>
            <Textarea
              value={scopeDescription}
              onChange={(e) => setScopeDescription(e.target.value)}
              rows={2}
              className="min-h-[58px] resize-none rounded-xl border-black/10 bg-[#F7F6F3] px-3 py-2 text-[12.5px] leading-relaxed text-foreground shadow-none focus-visible:border-primary focus-visible:ring-0"
            />
          </div>

          <Button
            type="button"
            onClick={handleGenerateEstimate}
            disabled={isAnalyzing}
            className="h-10 w-full rounded-full bg-primary text-[13px] font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            <Sparkles className="size-4" />
            <span>
              {isAnalyzing ? 'Generating Estimate…' : 'Generate AI Estimate'}
            </span>
          </Button>
        </div>
      </Card>

      {/* Itemized Estimate Breakdown */}
      <Card className="rounded-3xl border-black/[0.06] bg-white shadow-xs">
        <CardContent className="space-y-3.5 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10.5px] font-semibold tracking-wider text-muted-foreground uppercase">
                Estimated Total
              </p>
              <p className="text-[26px] leading-tight font-bold tracking-tight text-primary">
                $
                {grandTotal.toLocaleString('en-US', {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                })}
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportQuoteCsv}
              className="inline-flex items-center gap-1 rounded-full bg-[#F7F6F3] px-3 py-1.5 text-[11.5px] font-medium text-foreground hover:bg-[#EFECE6]"
            >
              <Download className="size-3.5 text-primary" />
              <span>Export</span>
            </button>
          </div>

          {/* Materials vs Labor vs Markup Pills */}
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl bg-[#F7F6F3] px-2.5 py-2">
              <p className="text-[10px] font-medium text-muted-foreground">
                Materials
              </p>
              <p className="text-[13px] font-semibold text-foreground">
                ${materialsTotal.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F7F6F3] px-2.5 py-2">
              <p className="text-[10px] font-medium text-muted-foreground">
                Labor
              </p>
              <p className="text-[13px] font-semibold text-foreground">
                ${laborTotal.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F7F6F3] px-2.5 py-2">
              <p className="text-[10px] font-medium text-muted-foreground">
                Markup ({markupPercent}%)
              </p>
              <p className="text-[13px] font-semibold text-foreground">
                ${markupAmount.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>

          <Separator className="bg-black/[0.05]" />

          {/* Line Items */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                Itemized Breakdown ({lineItems.length})
              </p>
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-primary hover:underline"
              >
                <Plus className="size-3.5" />
                <span>Add Item</span>
              </button>
            </div>

            {showAddForm ? (
              <form
                onSubmit={handleAddCustomItem}
                className="space-y-2 rounded-2xl border border-black/[0.08] bg-[#F7F6F3] p-3"
              >
                <Input
                  type="text"
                  placeholder="Line item description (e.g. Drywall patch)"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  className="h-8 rounded-xl border-black/10 bg-white text-[12px] shadow-none"
                  required
                />
                <div className="grid grid-cols-3 gap-2">
                  <Select
                    value={newItemCategory}
                    onValueChange={(v) => {
                      if (v === 'Materials' || v === 'Labor') {
                        setNewItemCategory(v)
                      }
                    }}
                  >
                    <SelectTrigger className="h-8 w-full rounded-xl border-black/10 bg-white px-2.5 text-[11.5px] shadow-none data-[size=default]:h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl bg-white p-1">
                      <SelectItem value="Materials" className="text-[12px]">
                        Materials
                      </SelectItem>
                      <SelectItem value="Labor" className="text-[12px]">
                        Labor
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    type="number"
                    min="1"
                    placeholder="Qty"
                    value={newItemQty}
                    onChange={(e) => setNewItemQty(e.target.value)}
                    className="h-8 rounded-xl border-black/10 bg-white text-[12px] shadow-none"
                    required
                  />
                  <Input
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="Price $"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    className="h-8 rounded-xl border-black/10 bg-white text-[12px] shadow-none"
                    required
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAddForm(false)}
                    className="h-7 rounded-full text-[11.5px]"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    className="h-7 rounded-full bg-primary px-3 text-[11.5px] text-primary-foreground"
                  >
                    Add Line
                  </Button>
                </div>
              </form>
            ) : null}

            <div className="space-y-2">
              {lineItems.map((item) => {
                const lineTotal = item.quantity * item.unitPrice
                const isLabor = item.category === 'Labor'

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-black/[0.05] bg-[#F7F6F3]/60 px-3 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12.5px] font-semibold text-foreground">
                        {item.name}
                      </p>
                      <div className="mt-0.5 flex items-center gap-1.5">
                        <Badge
                          variant="secondary"
                          className={`gap-1 rounded-full px-2 py-0 text-[10px] font-medium ${
                            isLabor
                              ? 'bg-foreground/10 text-foreground'
                              : 'bg-primary/10 text-primary'
                          }`}
                        >
                          {isLabor ? (
                            <Hammer className="size-2.5" />
                          ) : (
                            <Package className="size-2.5" />
                          )}
                          {item.category}
                        </Badge>
                        <span className="text-[11px] text-muted-foreground">
                          {item.quantity} {item.unit} × ${item.unitPrice}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-[13px] font-bold text-foreground">
                        ${lineTotal.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-full p-1 text-muted-foreground/70 transition hover:bg-black/5 hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Overhead & Profit Markup Selector */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11.5px] font-medium text-muted-foreground">
              Overhead & Markup
            </span>
            <div className="flex gap-1">
              {MARKUP_OPTIONS.map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setMarkupPercent(pct)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    markupPercent === pct
                      ? 'bg-foreground text-background'
                      : 'bg-[#F7F6F3] text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Upsell Suggestions */}
      {activePreset.upsells.length > 0 ? (
        <Card className="rounded-3xl border-black/[0.06] bg-white shadow-xs">
          <CardContent className="space-y-2.5 p-4">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-primary" />
              <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                AI Recommended Upgrades
              </p>
            </div>

            {activePreset.upsells.map((upsell) => {
              const isAdded = addedUpsellIds.includes(upsell.id)
              return (
                <div
                  key={upsell.id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#F7F6F3] p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-semibold text-foreground">
                      {upsell.title}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {upsell.description}
                    </p>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant={isAdded ? 'secondary' : 'outline'}
                    onClick={() => handleAddUpsell(upsell.id)}
                    disabled={isAdded}
                    className={`h-8 shrink-0 rounded-full px-3 text-[11.5px] font-semibold ${
                      isAdded
                        ? 'bg-emerald-500/15 text-emerald-700'
                        : 'border-primary/30 bg-white text-primary hover:bg-primary/5'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="size-3" />
                        <span>Added</span>
                      </>
                    ) : (
                      <span>+${upsell.price}</span>
                    )}
                  </Button>
                </div>
              )
            })}
          </CardContent>
        </Card>
      ) : null}

      {/* Bottom CTA */}
      <div className="pb-2">
        <Button
          type="button"
          onClick={() => onOpenSchedule(selectedServiceId)}
          className="h-11 w-full rounded-full bg-foreground text-[13px] font-semibold text-background shadow-sm hover:bg-foreground/90"
        >
          Lock Estimate & Book Free Site Visit
        </Button>
      </div>
    </div>
  )
}
