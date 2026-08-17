import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Heart, Sparkles, Award, RefreshCw, CheckCircle } from 'lucide-react';
import { toPng } from 'html-to-image';
import RosePetals from './RosePetals';
import { VOWS_DATA } from './VowModal';

export default function CertificateScreen({ syncState }) {
  const { roomState, resetMandap } = syncState;
  const certificateRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const completedDate = roomState.completedAt || new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleDownload = async () => {
    if (!certificateRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(certificateRef.current, {
        quality: 0.95,
        cacheBust: true,
        style: {
          transform: 'scale(1)',
        }
      });
      const link = document.createElement('a');
      link.download = `Sanyam_Architaaa_Certificate_of_7_Vows.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error generating certificate image:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-60px)] flex flex-col items-center justify-center p-4 sm:p-8 overflow-x-hidden">
      {/* Rose Petals Eruption */}
      <RosePetals active={true} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-20 w-full max-w-3xl flex flex-col items-center gap-6"
      >
        {/* Certificate Container to be captured */}
        <div
          ref={certificateRef}
          className="w-full bg-[#16060e] rounded-3xl p-6 sm:p-12 border-4 border-amber-500/60 shadow-[0_0_80px_rgba(255,215,0,0.3)] text-center relative overflow-hidden"
          style={{
            backgroundImage: 'radial-gradient(circle at center, #2d0a17 0%, #150309 70%, #080205 100%)'
          }}
        >
          {/* Ornate Inner Border Frame */}
          <div className="absolute inset-3 sm:inset-5 border-2 border-amber-400/40 rounded-2xl pointer-events-none flex flex-col justify-between p-2">
            <div className="flex justify-between text-amber-400/60 text-lg font-cinzel">
              <span>🪔</span><span>🪔</span>
            </div>
            <div className="flex justify-between text-amber-400/60 text-lg font-cinzel">
              <span>🪔</span><span>🪔</span>
            </div>
          </div>

          {/* Top Om & Sacred Symbol */}
          <div className="relative z-10 flex flex-col items-center mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-600 p-[2px] shadow-[0_0_25px_rgba(255,215,0,0.6)]">
              <div className="w-full h-full bg-[#18050e] rounded-full flex items-center justify-center">
                <span className="font-cinzel text-amber-300 text-3xl font-bold">ॐ</span>
              </div>
            </div>
            <span className="mt-3 font-cinzel text-amber-400 text-xs tracking-[0.4em] uppercase">
              SHUBH VIVAH • SACRED UNION
            </span>
          </div>

          {/* Main Title Header */}
          <h1 className="relative z-10 font-cinzel text-3xl sm:text-5xl font-black gold-gradient-text tracking-wide mb-2">
            Certificate of Vows
          </h1>

          <p className="relative z-10 font-playfair text-amber-200 text-base sm:text-xl italic max-w-xl mx-auto mb-6">
            "Sanyam &amp; Architaaa have completed their 7 Vows on Couple's Day."
          </p>

          {/* Golden Seal Divider */}
          <div className="relative z-10 flex items-center justify-center gap-4 my-4">
            <div className="h-[1px] w-20 sm:w-36 bg-gradient-to-r from-transparent to-amber-500/60" />
            <div className="flex items-center gap-1.5 text-amber-400 font-cinzel text-xs font-semibold px-3 py-1 bg-amber-950/60 rounded-full border border-amber-500/40">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>SAPTAPADI COMPLETED</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            </div>
            <div className="h-[1px] w-20 sm:w-36 bg-gradient-to-l from-transparent to-amber-500/60" />
          </div>

          {/* 7 Completed Vows Grid */}
          <div className="relative z-10 my-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {VOWS_DATA.map((vow) => (
              <div
                key={vow.index}
                className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/20 flex items-start gap-2 text-xs"
              >
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-300 font-cinzel block font-bold">{vow.number}: {vow.title}</strong>
                  <span className="text-amber-100/80 font-playfair italic line-clamp-2">"{vow.promise}"</span>
                </div>
              </div>
            ))}
          </div>

          {/* Couple Signatures & Timestamp */}
          <div className="relative z-10 mt-8 pt-6 border-t border-amber-500/30 grid grid-cols-2 gap-6 items-center">
            {/* Groom Signature */}
            <div className="flex flex-col items-center">
              <span className="font-script text-3xl sm:text-4xl text-amber-300">Sanyam</span>
              <div className="w-32 h-[1px] bg-amber-500/40 my-1" />
              <span className="font-cinzel text-[10px] uppercase text-amber-400/80 tracking-widest">GROOM</span>
            </div>

            {/* Bride Signature */}
            <div className="flex flex-col items-center">
              <span className="font-script text-3xl sm:text-4xl text-amber-300">Architaaa</span>
              <div className="w-32 h-[1px] bg-amber-500/40 my-1" />
              <span className="font-cinzel text-[10px] uppercase text-amber-400/80 tracking-widest">BRIDE</span>
            </div>
          </div>

          {/* Date Tag */}
          <p className="relative z-10 mt-6 text-xs font-cinzel text-amber-300/70 tracking-widest uppercase">
            Bound in sacred matrimony &bull; {completedDate}
          </p>
        </div>

        {/* Action Buttons: Download & Re-enter */}
        <div className="w-full flex flex-wrap items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            disabled={downloading}
            className="py-3.5 px-8 rounded-2xl font-cinzel font-bold text-base bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-black shadow-[0_0_30px_rgba(255,215,0,0.6)] hover:shadow-[0_0_50px_rgba(255,215,0,0.9)] border border-amber-200 flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-5 h-5" />
            <span>{downloading ? 'Generating Image...' : 'Download Certificate'}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetMandap}
            className="py-3.5 px-6 rounded-2xl font-cinzel font-bold text-sm bg-black/60 text-amber-200 border border-amber-500/40 hover:bg-amber-950/60 flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-amber-400" />
            <span>Re-enter Mandap</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
