'use client';

import type { SaleChargeSnapshot } from '@/types';
import { feeBasisLabel, marketFeeBasisLabel } from '@/utils/sale-charges';
import { formatRupee } from '@/utils/settlement';

export function InvoiceChargeSummary({
  charges,
  title = 'Invoice Summary',
}: {
  charges: SaleChargeSnapshot;
  title?: string;
}) {
  const rows = [
    { label: 'Product Subtotal', detail: 'Amount before mandi fees', amount: charges.productSubtotal },
    {
      label: 'Amali',
      detail: feeBasisLabel(charges.bagCount, charges.amaliPerBag, charges.amaliEnabled),
      amount: charges.amaliAmount,
    },
    {
      label: 'Market Fee',
      detail: marketFeeBasisLabel(charges),
      amount: charges.marketFeeAmount,
    },
    ...(charges.otherCharges > 0
      ? [{ label: 'Other Charges', detail: 'Additional charges on this invoice', amount: charges.otherCharges }]
      : []),
    ...((charges.taxAmount ?? 0) > 0
      ? [{ label: 'GST / Tax', detail: charges.taxPercent != null ? `${charges.taxPercent}% of the invoice` : 'Entered amount', amount: charges.taxAmount ?? 0 }]
      : []),
  ];

  return (
    <div className="rounded-2xl bg-surface-container-low/70 p-4 sm:p-5 max-md:p-3">
      <span className="max-md:hidden text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">{title}</span>
      <div className="mt-3 space-y-2 max-md:mt-0 max-md:space-y-1.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start justify-between gap-4 text-xs">
            <div>
              <div className="font-semibold text-on-surface">{row.label === 'Product Subtotal' ? <><span className="max-md:hidden">{row.label}</span><span className="md:hidden">Goods</span></> : row.label}</div>
              <div className={`text-[11px] text-on-surface-variant ${row.label === 'Product Subtotal' ? 'max-md:hidden' : ''}`}>{row.detail}</div>
            </div>
            <div className="font-bold font-display text-on-surface">₹{formatRupee(row.amount)}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 max-md:mt-2 max-md:pt-2 max-md:border-t max-md:border-surface-container-high flex items-end justify-between gap-4">
        <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
          <span className="max-md:hidden">Final Invoice</span>
          <span className="md:hidden">Total</span>
        </span>
        <span className="text-2xl max-md:text-3xl font-extrabold font-display text-success">₹{formatRupee(charges.finalInvoiceAmount)}</span>
      </div>
    </div>
  );
}
