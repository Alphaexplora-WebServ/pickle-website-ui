import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { BookingReceipt } from '../../../shared/models/types';
import { dateLabel, peso, timeRange } from '../../../shared/utils/format';

export const Confirmation = ({ receipt }: { receipt: BookingReceipt }) => (
  <motion.section initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="wrap max-w-2xl py-16">
    <h1 className="text-5xl md:text-6xl">Booking sent</h1>
    <p className="mt-3">It is not confirmed yet. We will check your payment and text you. Keep this reference number.</p>
    <p className="mt-6 rounded-2xl bg-aqua p-6 font-display text-4xl">{receipt.reference}</p>
    <p className="mt-4 text-lg">{receipt.courtName}, {dateLabel(receipt.date)}, {timeRange(receipt.startHour, receipt.endHour)}</p>
    <p className="text-lg">{peso(receipt.amount)}</p>
    <Link to="/" className="btn btn-ink mt-6">Back to home</Link>
  </motion.section>
);
