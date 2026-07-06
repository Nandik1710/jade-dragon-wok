import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, RotateCcw, X } from 'lucide-react';
import jsPDF from 'jspdf';
import { useRestaurant } from '../../context/RestaurantContext';
import { formatCurrency } from '../../utils/currency';
import { getReadableDateTime } from '../../utils/receipt';

export default function Receipt() {
  const { restaurant, successOrder, setSuccessOrder, receiptOpen, setReceiptOpen } = useRestaurant();
  const dateTime = getReadableDateTime();

  if (!successOrder || !receiptOpen) return null;

  const downloadPdf = () => {
    const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
    let y = 18;
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(18);
    pdf.text(restaurant.name, 20, y);
    y += 8;
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Receipt: ${successOrder.receiptNumber}`, 20, y);
    y += 6;
    pdf.text(`Date: ${dateTime.date}  Time: ${dateTime.time}`, 20, y);
    y += 12;
    successOrder.items.forEach((item) => {
      pdf.text(`${item.name} x ${item.quantity}`, 20, y);
      pdf.text(formatCurrency(item.price * item.quantity), 165, y, { align: 'right' });
      y += 7;
    });
    y += 5;
    pdf.line(20, y, 170, y);
    y += 8;
    pdf.text(`Subtotal: ${formatCurrency(successOrder.totals.subtotal)}`, 20, y);
    y += 7;
    pdf.text(`GST: ${formatCurrency(successOrder.totals.gst)}`, 20, y);
    y += 7;
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Grand Total: ${formatCurrency(successOrder.totals.grandTotal)}`, 20, y);
    pdf.save(`${successOrder.receiptNumber}.pdf`);
  };

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="absolute inset-0 bg-dragon-black/75" />
        <motion.section
          initial={{ y: 40, scale: 0.96 }}
          animate={{ y: 0, scale: 1 }}
          exit={{ y: 30, opacity: 0 }}
          className="absolute inset-x-4 top-8 mx-auto max-w-[398px] overflow-hidden rounded-[32px] bg-white shadow-2xl"
          aria-label="Order receipt"
        >
          <div className="receipt-printable p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase text-dragon-red">Receipt</p>
                <h2 className="text-2xl font-black text-dragon-black">{restaurant.name}</h2>
                <p className="mt-1 text-xs font-bold text-zinc-500">{restaurant.tagline}</p>
              </div>
              <button
                onClick={() => setReceiptOpen(false)}
                className="no-print grid h-10 w-10 place-items-center rounded-full bg-zinc-100"
                type="button"
                aria-label="Close receipt"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 rounded-2xl bg-dragon-ivory p-4 text-xs font-bold text-zinc-600">
              <p>Receipt No: {successOrder.receiptNumber}</p>
              <p>Date: {dateTime.date}</p>
              <p>Time: {dateTime.time}</p>
            </div>

            <div className="mt-4 space-y-3">
              {successOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 border-b border-dashed border-zinc-200 pb-3 text-sm">
                  <div>
                    <p className="font-black text-dragon-black">{item.name}</p>
                    <p className="text-xs font-bold text-zinc-500">
                      {item.quantity} x {formatCurrency(item.price)}
                    </p>
                  </div>
                  <p className="font-black">{formatCurrency(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 text-sm font-bold">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span>{formatCurrency(successOrder.totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>GST</span>
                <span>{formatCurrency(successOrder.totals.gst)}</span>
              </div>
              <div className="flex justify-between pt-2 text-xl font-black text-dragon-black">
                <span>Grand Total</span>
                <span>{formatCurrency(successOrder.totals.grandTotal)}</span>
              </div>
            </div>
          </div>

          <div className="no-print grid grid-cols-3 gap-2 bg-dragon-ivory p-4">
            <button
              onClick={() => window.print()}
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-white text-xs font-black"
              type="button"
            >
              <Printer className="h-4 w-4" />
              Print
            </button>
            <button
              onClick={downloadPdf}
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-white text-xs font-black"
              type="button"
            >
              <Download className="h-4 w-4" />
              PDF
            </button>
            <button
              onClick={() => {
                setReceiptOpen(false);
                setSuccessOrder(null);
              }}
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-dragon-red text-xs font-black text-white"
              type="button"
            >
              <RotateCcw className="h-4 w-4" />
              Menu
            </button>
          </div>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  );
}
