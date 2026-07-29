/* ─────────────────────────────────────────────────────────────
   Printora – Invoice PDF generator
   Builds a professional A4 PDF invoice from real order data (jsPDF +
   jsPDF-AutoTable) and triggers a browser download. Shared by the
   order-success page and the account order-history page so
   "Download Invoice" behaves identically everywhere.
   ───────────────────────────────────────────────────────────── */

import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatEstimatedDelivery } from '@/lib/checkout';
import type { Order } from '@/types/order';
import type { PaymentInfo } from '@/types/payment';

const BRAND_BLUE: [number, number, number] = [37, 99, 235]; // #2563EB
const INK: [number, number, number] = [15, 23, 42]; // #0F172A
const MUTED: [number, number, number] = [100, 116, 139]; // #64748B
const BORDER: [number, number, number] = [226, 232, 240]; // #E2E8F0

function formatMoney(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-IN')}`;
}

function formatOrderDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatPaymentMethod(payment: PaymentInfo): string {
  switch (payment.method) {
    case 'upi':
      return `UPI${payment.upiId ? ` — ${payment.upiId}` : ''}`;
    case 'credit-card':
      return `Credit Card${payment.cardNumberMasked ? ` — ${payment.cardNumberMasked}` : ''}`;
    case 'debit-card':
      return `Debit Card${payment.cardNumberMasked ? ` — ${payment.cardNumberMasked}` : ''}`;
    case 'net-banking':
      return `Net Banking${payment.bankName ? ` — ${payment.bankName}` : ''}`;
    case 'cod':
      return 'Cash on Delivery';
    default:
      return payment.method;
  }
}

/** Draws the Printora brand mark (blue badge + wordmark) — no separate logo image asset exists in the project. */
function drawLogo(doc: jsPDF, x: number, y: number) {
  doc.setFillColor(...BRAND_BLUE);
  doc.roundedRect(x, y, 10, 10, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text('PR', x + 5, y + 6.8, { align: 'center' });

  doc.setTextColor(...INK);
  doc.setFontSize(16);
  doc.text('Printora', x + 14, y + 7.5);
}

/** Builds the A4 invoice PDF for an order and returns the jsPDF document (not yet saved). */
export function buildInvoicePdf(order: Order): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 14;

  // ── Header: logo + invoice meta ──────────────────────────────
  drawLogo(doc, marginX, 14);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...INK);
  doc.text('INVOICE', pageWidth - marginX, 20, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  const metaLines = [
    [`Invoice Number:`, `INV-${order.orderId}`],
    [`Order ID:`, order.orderId],
    [`Order Date:`, formatOrderDate(order.orderDate)],
    [`Estimated Delivery:`, formatEstimatedDelivery(order.estimatedDelivery)],
  ];
  let metaY = 27;
  for (const [label, value] of metaLines) {
    doc.text(label, pageWidth - marginX - 45, metaY);
    doc.setTextColor(...INK);
    doc.text(value, pageWidth - marginX, metaY, { align: 'right' });
    doc.setTextColor(...MUTED);
    metaY += 5;
  }

  doc.setDrawColor(...BORDER);
  doc.line(marginX, 32, pageWidth - marginX, 32);

  // ── Customer + Shipping Address ───────────────────────────────
  const colWidth = (pageWidth - marginX * 2 - 10) / 2;
  const detailsY = 42;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...INK);
  doc.text('Customer Details', marginX, detailsY);
  doc.text('Shipping Address', marginX + colWidth + 10, detailsY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);

  const customerLines = [
    `${order.address.firstName} ${order.address.lastName}`,
    order.address.email,
    order.address.phone,
    ...(order.address.company ? [order.address.company] : []),
  ];
  const shippingLines = [
    `${order.address.firstName} ${order.address.lastName}`,
    `${order.address.addressLine1}${order.address.addressLine2 ? `, ${order.address.addressLine2}` : ''}`,
    `${order.address.city}, ${order.address.state} ${order.address.pincode}`,
    order.address.country,
  ];

  customerLines.forEach((line, i) => doc.text(line, marginX, detailsY + 6 + i * 5));
  shippingLines.forEach((line, i) => doc.text(line, marginX + colWidth + 10, detailsY + 6 + i * 5));

  // ── Product table ─────────────────────────────────────────────
  const tableStartY = detailsY + 6 + Math.max(customerLines.length, shippingLines.length) * 5 + 8;

  autoTable(doc, {
    startY: tableStartY,
    head: [['Product', 'Qty', 'Unit Price', 'Amount']],
    body: order.items.map((item) => [
      item.productName,
      String(item.quantity),
      formatMoney(item.price),
      formatMoney(item.price * item.quantity),
    ]),
    margin: { left: marginX, right: marginX },
    styles: { fontSize: 9.5, textColor: INK, lineColor: BORDER, lineWidth: 0.1 },
    headStyles: { fillColor: BRAND_BLUE, textColor: [255, 255, 255], fontStyle: 'bold' },
    columnStyles: {
      1: { halign: 'center', cellWidth: 18 },
      2: { halign: 'right', cellWidth: 32 },
      3: { halign: 'right', cellWidth: 32 },
    },
  });

  // ── Totals ───────────────────────────────────────────────────
  const afterTableY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8;
  const totalsX = pageWidth - marginX - 60;
  let totalsY = afterTableY;

  const totalsRows: Array<[string, string, boolean?]> = [
    ['Subtotal', formatMoney(order.subtotal)],
    ...(order.discount > 0 ? ([[order.couponLabel ? `Discount (${order.couponLabel})` : 'Discount', `-${formatMoney(order.discount)}`]] as Array<[string, string]>) : []),
    ['Shipping', order.shipping === 0 ? 'Free' : formatMoney(order.shipping)],
    ['Tax', formatMoney(order.tax)],
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  for (const [label, value] of totalsRows) {
    doc.setTextColor(...MUTED);
    doc.text(label, totalsX, totalsY);
    doc.setTextColor(...INK);
    doc.text(value, pageWidth - marginX, totalsY, { align: 'right' });
    totalsY += 6;
  }

  doc.setDrawColor(...BORDER);
  doc.line(totalsX - 5, totalsY - 2, pageWidth - marginX, totalsY - 2);
  totalsY += 4;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...INK);
  doc.text('Grand Total', totalsX, totalsY);
  doc.text(formatMoney(order.grandTotal), pageWidth - marginX, totalsY, { align: 'right' });

  // ── Payment method ───────────────────────────────────────────
  totalsY += 10;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  doc.text('Payment Method:', marginX, totalsY);
  doc.setTextColor(...INK);
  doc.text(formatPaymentMethod(order.payment), marginX + 32, totalsY);

  // ── Thank you / footer ───────────────────────────────────────
  const footerY = doc.internal.pageSize.getHeight() - 20;
  doc.setDrawColor(...BORDER);
  doc.line(marginX, footerY - 8, pageWidth - marginX, footerY - 8);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...BRAND_BLUE);
  doc.text('Thank you for shopping with Printora!', pageWidth / 2, footerY, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text('This is a computer-generated invoice.', pageWidth / 2, footerY + 5, { align: 'center' });

  return doc;
}

export function downloadInvoice(order: Order): void {
  const doc = buildInvoicePdf(order);
  doc.save(`Printora_Invoice_${order.orderId}.pdf`);
}
