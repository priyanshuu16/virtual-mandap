import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, CheckCircle2, Flame, Award } from 'lucide-react';
import MarigoldPetals from './MarigoldPetals';

export const VOWS_DATA = [
  {
    index: 0,
    number: "Vow 1",
    title: "Nourishment & Care",
    sanskrit: "ॐ एष एकपदी भव सा मामनुव्रता भव।",
    translation: "Pratham Phera: Support & Nourishment",
    promise: "We promise to nourish each other's souls, support each other's ambitions, and share late-night cravings & favorite meals together, forever."
  },
  {
    index: 1,
    number: "Vow 2",
    title: "Strength & Resilience",
    sanskrit: "ॐ ऊर्जे द्विपदी भव सा मामनुव्रता भव।",
    translation: "Dwitiya Phera: Strength & Harmony",
    promise: "We promise to stand strong together through every distance, storm, and joy, remaining each other's safest harbor and pillar of strength."
  },
  {
    index: 2,
    number: "Vow 3",
    title: "Prosperity & Dreams",
    sanskrit: "ॐ रायस्पोषाय त्रिपदी भव सा मामनुव्रता भव।",
    translation: "Tritiya Phera: Prosperity & Growth",
    promise: "We promise to celebrate every small victory, build our dream life together, and encourage each other's highest aspirations with pride."
  },
  {
    index: 3,
    number: "Vow 4",
    title: "Family & Laughter",
    sanskrit: "ॐ मायोभवाय चतुष्पदी भव सा मामनुव्रता भव।",
    translation: "Chaturtha Phera: Family & Joy",
    promise: "We promise to build a home filled with warmth, endless laughter, mutual respect, and infinite happiness for our loved ones."
  },
  {
    index: 4,
    number: "Vow 5",
    title: "Love & Deep Trust",
    sanskrit: "ॐ प्रजाभ्यः पञ्चपदी भव सा मामनुव्रता भव।",
    translation: "Panchama Phera: Loyalty & Trust",
    promise: "We promise to guard each other's trust fiercely, communicate openly with kindness, and keep our romance glowing brighter each day."
  },
  {
    index: 5,
    number: "Vow 6",
    title: "Health & Togetherness",
    sanskrit: "ॐ ऋतुभ्यः षट्पदी भव सा मामनुव्रता भव।",
    translation: "Shashth Phera: Health & Well-being",
    promise: "We promise to cherish each other in sickness and in health, keeping our hearts tightly bound across any physical distance."
  },
  {
    index: 6,
    number: "Vow 7",
    title: "Lifelong Companionship",
    sanskrit: "ॐ सखे सप्तपदी भव सा मामनुव्रता भव।",
    translation: "Saptama Phera: Eternal Unity",
    promise: "With this 7th step around the sacred flame, we become best friends and partners for life, united in body, mind, and eternal love."
  }
];

export default function VowModal({ syncState }) {
  const {
    role,
    partnerRole,
    roomState,
    confirmPromise
  } = syncState;

  const currentVowIndex = roomState.currentVowIndex || 0;
  const currentVow = VOWS_DATA[currentVowIndex] || VOWS_DATA[0];

  const myPromised = roomState.promised?.[role];
  const partnerPromised = roomState.promised?.[partnerRole];
  const bothPromised = myPromised && partnerPromised;

  const myName = role === 'sanyam' ? 'Sanyam' : 'Architaaa';
  const partnerName = partnerRole === 'sanyam' ? 'Sanyam' : 'Architaaa';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <MarigoldPetals count={25} />

      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 30 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative z-10 w-full max-w-xl glass-panel-dark rounded-3xl p-6 sm:p-10 border-2 border-amber-500/40 shadow-[0_0_60px_rgba(212,175,55,0.3)] text-center flex flex-col items-center gap-6"
      >
        {/* Top Gold Seal / Header Badge */}
        <div className="flex flex-col items-center">
          <div className="px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-300 font-cinzel text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>PHERA {currentVowIndex + 1} OF 7 COMPLETED</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <h2 className="mt-3 font-cinzel text-2xl sm:text-3xl font-extrabold gold-gradient-text">
            {currentVow.number}: {currentVow.title}
          </h2>
        </div>

        {/* Sanskrit Mantram Verse */}
        <div className="w-full py-3 px-4 rounded-2xl bg-amber-950/30 border border-amber-500/20 text-amber-200/90 italic font-serif text-sm sm:text-base">
          <p className="font-playfair text-amber-300 font-semibold mb-1">"{currentVow.sanskrit}"</p>
          <span className="text-xs text-amber-400/70 font-cinzel uppercase tracking-wider">
            {currentVow.translation}
          </span>
        </div>

        {/* The Promise Content */}
        <div className="w-full my-1 p-5 rounded-2xl bg-gradient-to-b from-[#2a0c16] to-[#15060b] border border-amber-500/30 text-amber-100 font-playfair text-base sm:text-lg leading-relaxed shadow-inner">
          <p className="text-amber-300 font-script text-3xl mb-2">Our Sacred Promise</p>
          <p className="italic">"{currentVow.promise}"</p>
        </div>

        {/* Real-time Confirmation Status */}
        <div className="w-full grid grid-cols-2 gap-3">
          {/* My Status */}
          <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between ${
            myPromised ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-black/40 border-amber-500/20 text-amber-400/60'
          }`}>
            <span>{myName}:</span>
            <span className="flex items-center gap-1">
              {myPromised ? <><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Promised</> : 'Pending...'}
            </span>
          </div>

          {/* Partner Status */}
          <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between ${
            partnerPromised ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-black/40 border-amber-500/20 text-amber-400/60'
          }`}>
            <span>{partnerName}:</span>
            <span className="flex items-center gap-1">
              {partnerPromised ? <><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Promised</> : 'Waiting...'}
            </span>
          </div>
        </div>

        {/* Interactive "I Promise" Sync Button */}
        <div className="w-full pt-2">
          {!myPromised ? (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={confirmPromise}
              className="w-full py-4 px-6 rounded-2xl font-cinzel font-bold text-lg tracking-wider bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-black shadow-[0_0_35px_rgba(255,215,0,0.6)] hover:shadow-[0_0_55px_rgba(255,215,0,0.9)] border border-amber-200 flex items-center justify-center gap-3 transition-all"
            >
              <Heart className="w-5 h-5 fill-black" />
              <span>I Promise</span>
            </motion.button>
          ) : (
            <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-amber-200 font-semibold text-sm flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              <span>
                {bothPromised
                  ? 'Both promised! Advancing...'
                  : `You clicked I Promise! Waiting for ${partnerName}...`}
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
