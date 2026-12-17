import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Transaction } from '../../types';
import confetti from 'canvas-confetti';
import {
  Wallet,
  CreditCard,
  QrCode,
  ArrowUpRight,
  Download,
  CheckCircle2,
  AlertCircle,
  Clock,
  Building,
  Receipt,
  FileText,
  DollarSign,
  Copy,
  Check,
  X,
  Sparkles,
} from 'lucide-react';

export const FinancialView: React.FC = () => {
  const { financial, transactions, addPayment, student, showToast, t, language } = useApp();

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'credit_card' | 'fawry' | 'instapay' | 'cashier' | 'bank_deposit'>('fawry');
  const [paymentAmount, setPaymentAmount] = useState<number>(1000);
  const [activeReceipt, setActiveReceipt] = useState<Transaction | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Temporary payment processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentDoneTx, setPaymentDoneTx] = useState<Transaction | null>(null);

  const handleProcessPayment = () => {
    if (paymentAmount <= 0) {
      showToast(
        language === 'ar' ? 'يرجى إدخال مبلغ صحيح للسداد' : 'Please enter a valid payment amount',
        'warning'
      );
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const ref = `${selectedMethod.slice(0, 3).toUpperCase()}-${Math.floor(100000000 + Math.random() * 900000000)}`;
      addPayment(paymentAmount, selectedMethod, ref);

      const createdTx: Transaction = {
        id: `tx_${Date.now()}`,
        referenceNo: ref,
        date: new Date().toISOString().split('T')[0],
        title: `${selectedMethod.toUpperCase()} Payment - ${paymentAmount} LE`,
        titleAr: `سداد ${paymentAmount} ج.م عبر ${selectedMethod}`,
        amount: paymentAmount,
        method: selectedMethod,
        status: 'completed',
        semester: financial.currentSemester,
      };

      setPaymentDoneTx(createdTx);
      showToast(
        language === 'ar'
          ? `تم سداد مبلغ ${paymentAmount.toLocaleString()} ج.م بنجاح عبر ${selectedMethod.toUpperCase()}`
          : `Payment of ${paymentAmount.toLocaleString()} LE completed successfully via ${selectedMethod.toUpperCase()}`,
        'success'
      );
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    }, 1200);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Wallet className="w-5 h-5 text-blue-600" />
            {t.balanceOverview}
          </h2>
          <p className="text-xs text-slate-500">
            {language === 'ar' ? 'كشف الحساب المالي وسداد الرسوم الجامعية' : 'Tuition statements, fee discounts & multi-channel payments'}
          </p>
        </div>

        <button
          onClick={() => {
            setIsPaymentModalOpen(true);
            setPaymentDoneTx(null);
          }}
          className="py-1.5 px-3 rounded-xl bg-[#22396F] hover:bg-[#010736] text-[#FCF1D0] font-bold text-xs shadow-sm flex items-center gap-1 transition-all border border-[#FCF1D0]/30"
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>+ {t.addPayment}</span>
        </button>
      </div>

      {/* Official Balance Statement Card in Palette Colors */}
      <div className="p-5 rounded-3xl bg-gradient-to-br from-[#010736] via-[#0D1C42] to-[#22396F] text-[#FCF1D0] shadow-xl space-y-4 border border-[#22396F]/50">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <span className="text-xs uppercase font-bold text-[#FCF1D0]/90 tracking-widest block">
              Semester: {financial.currentSemester}
            </span>
            <h3 className="text-base font-bold text-white mt-0.5">
              {t.accountBalance}
            </h3>
          </div>
          <div className="text-end">
            <span className="text-2xl font-black text-[#FCF1D0]">
              {financial.studentBalance.toFixed(2)} {t.leCurrency}
            </span>
            <span className="text-xs font-semibold text-[#FCF1D0]/80 block font-mono">
              [{financial.balanceHoursCovered} {t.hoursShort} {t.hoursCovered}]
            </span>
          </div>
        </div>

        {/* Detailed Breakdown Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-[#010736]/70 border border-[#22396F]/50">
            <span className="text-xs font-medium text-[#FCF1D0]/70 block">{t.permittedHours}</span>
            <span className="text-base font-bold text-white font-mono">
              {financial.academicPermittedHours} {t.hoursShort}
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-[#010736]/70 border border-[#22396F]/50">
            <span className="text-xs font-medium text-[#FCF1D0]/70 block">{t.registeredHours}</span>
            <span className="text-base font-bold text-white font-mono">
              {financial.registeredHours} {t.hoursShort}
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-[#010736]/70 border border-[#22396F]/50">
            <span className="text-xs font-medium text-[#FCF1D0]/70 block">{t.creditHourCost}</span>
            <span className="text-sm font-bold text-slate-200 font-mono">
              {financial.creditHourPrice.toLocaleString()} {t.leCurrency}
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-[#010736]/70 border border-[#22396F]/50">
            <span className="text-xs font-bold text-[#FCF1D0] block">
              {t.excellenceDiscount} [{financial.creditHourDiscountRate}%]
            </span>
            <span className="text-sm font-bold text-[#FCF1D0] font-mono">
              - {financial.creditHourDiscountAmount.toLocaleString()} {t.leCurrency}
            </span>
          </div>
        </div>

        {/* Highlight Price After Discount */}
        <div className="p-3.5 rounded-2xl bg-[#010736]/80 border border-[#FCF1D0]/30 flex items-center justify-between text-xs">
          <div>
            <span className="text-xs text-[#FCF1D0] font-bold block">
              {t.afterDiscountPrice}
            </span>
            <span className="text-base font-black text-white font-mono">
              {financial.hourPriceAfterDiscount.toLocaleString()} {t.leCurrency}
            </span>
          </div>
          <div className="text-end text-xs text-[#FCF1D0]/90 font-medium">
            <span>Total Tuition: 17 × 1,552.245</span>
            <span className="block font-bold text-white">
              = {financial.totalSemesterFee.toLocaleString()} {t.leCurrency}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-[#FCF1D0]/90 pt-1">
          <span>Status: <strong className="text-white">{language === 'ar' ? 'مسدد بالكامل' : 'Paid in Full'}</strong></span>
          <span className="text-[#FCF1D0] font-mono">
            Paid: {financial.paidAmount.toLocaleString()} {t.leCurrency}
          </span>
        </div>
      </div>

      {/* Transaction History Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-blue-600" />
            {t.transactionHistory}
          </h3>
          <span className="text-xs text-slate-500 font-semibold">
            {transactions.length} Records
          </span>
        </div>

        <div className="space-y-2.5">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="p-2.5 rounded-2xl bg-[#010736] text-[#FCF1D0] shrink-0">
                  <Receipt className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-400 block">
                    Ref: {tx.referenceNo} · {tx.date}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate mt-0.5">
                    {language === 'ar' ? tx.titleAr : tx.title}
                  </h4>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400 capitalize">
                    {tx.method.replace('_', ' ')} · {tx.semester}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-end">
                <span className="text-sm font-black text-slate-900 dark:text-white font-mono block">
                  {tx.amount.toLocaleString()} {t.leCurrency}
                </span>
                <button
                  onClick={() => setActiveReceipt(tx)}
                  aria-label={`${language === 'ar' ? 'عرض إيصال' : 'View receipt'} ${tx.referenceNo}`}
                  className="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline flex items-center gap-1 justify-end mt-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'الإيصال' : 'Receipt'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Payment Modal */}
      {isPaymentModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-payment-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 id="add-payment-title" className="font-bold text-sm text-slate-900 dark:text-white">
                {t.addPayment}
              </h3>
              <button
                onClick={() => setIsPaymentModalOpen(false)}
                aria-label={t.close}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {paymentDoneTx ? (
              <div className="text-center py-4 space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-base text-slate-900 dark:text-white">
                  {t.paymentSuccess}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Reference: <strong className="font-mono">{paymentDoneTx.referenceNo}</strong>
                </p>
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => {
                      setActiveReceipt(paymentDoneTx);
                      setIsPaymentModalOpen(false);
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors"
                  >
                    {t.downloadReceipt}
                  </button>
                  <button
                    onClick={() => setIsPaymentModalOpen(false)}
                    className="py-2.5 px-4 text-xs font-semibold text-slate-600 dark:text-slate-400"
                  >
                    {t.close}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Method selector */}
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
                    {t.paymentChannels}
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      { id: 'fawry', label: 'Fawry Pay' },
                      { id: 'instapay', label: 'InstaPay' },
                      { id: 'credit_card', label: 'Visa / MasterCard' },
                      { id: 'cashier', label: 'Cashier' },
                      { id: 'bank_deposit', label: 'Bank Transfer' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMethod(m.id as any)}
                        className={`p-2.5 rounded-2xl border text-center font-semibold transition-all ${
                          selectedMethod === m.id
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount input */}
                <div>
                  <label htmlFor="payment-amount-input" className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Amount to Pay (LE)
                  </label>
                  <input
                    id="payment-amount-input"
                    type="number"
                    min="100"
                    step="100"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(Math.max(100, Number(e.target.value)))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Specific channel instruction details */}
                {selectedMethod === 'fawry' && (
                  <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs space-y-1">
                    <span className="font-bold text-amber-900 dark:text-amber-200">
                      Fawry Service Code: 7882 (University Tuition)
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 text-xs font-medium">
                      A 9-digit payment reference code will be generated valid for 48 hours at any Fawry retail outlet or FawryPlus branch.
                    </p>
                  </div>
                )}

                {selectedMethod === 'instapay' && (
                  <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-xs space-y-1">
                    <span className="font-bold text-purple-900 dark:text-purple-200">
                      University IPA Handle: uniflow@instapay
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 text-xs font-medium">
                      Send the transfer from your InstaPay mobile app and keep the 12-digit transaction number.
                    </p>
                  </div>
                )}

                <button
                  onClick={handleProcessPayment}
                  disabled={isProcessing}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <DollarSign className="w-4 h-4" />
                  <span>{isProcessing ? 'Processing payment...' : `${t.payNow} (${paymentAmount} LE)`}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Official Receipt Modal */}
      {activeReceipt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="official-receipt-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="text-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-mono uppercase tracking-widest text-blue-700 dark:text-blue-400 font-bold">
                Official Electronic Receipt
              </span>
              <h3 id="official-receipt-title" className="text-base font-extrabold text-slate-900 dark:text-white mt-1">
                uni flow University Cashier
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                Receipt #{activeReceipt.referenceNo}
              </p>
            </div>

            <div className="space-y-2 text-xs font-medium">
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Student:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{student.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Student ID:</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{student.studentId}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Date:</span>
                <span className="text-slate-800 dark:text-slate-200 font-mono">{activeReceipt.date}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Method:</span>
                <span className="capitalize font-semibold text-slate-800 dark:text-slate-200">{activeReceipt.method}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Semester:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{activeReceipt.semester}</span>
              </div>
              <div className="flex justify-between py-1 font-bold text-sm text-blue-700 dark:text-blue-400">
                <span>Amount Paid:</span>
                <span className="font-mono">{activeReceipt.amount.toLocaleString()} LE</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-center text-xs text-slate-600 dark:text-slate-300 font-medium">
              Verified & digitally signed by University Central Treasury.
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  showToast(language === 'ar' ? 'تم تنزيل الإيصال على جهازك بنجاح' : 'Receipt downloaded to device storage', 'success');
                  setActiveReceipt(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#010736] text-[#FCF1D0] font-bold text-xs flex items-center justify-center gap-1 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Save PDF</span>
              </button>
              <button
                onClick={() => setActiveReceipt(null)}
                className="py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
