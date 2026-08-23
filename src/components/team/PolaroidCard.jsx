import React from 'react';
import { motion } from 'framer-motion';
import defaultPhoto from '../../assets/placeholder-photo.svg';
import WashiTape from '../../assets/doodles/WashiTape';
import BinderClip from '../../assets/doodles/BinderClip';
import PinBrad from '../../assets/doodles/PinBrad';
import RayBurst from '../../assets/doodles/RayBurst';
import SparkleSwirl from '../../assets/doodles/SparkleSwirl';

export default function PolaroidCard({ 
  photo, 
  name, 
  role, 
  decoration = 'tape', // 'tape' | 'clip' | 'pin' | 'tape-corners' | 'none'
  cornerAccent = 'none', // 'burst-br' | 'swirl-tl' | 'sparkle-tr' | 'none'
  rotate = -3,
  className = ""
}) {
  const imageSrc = photo || defaultPhoto;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.04, rotate: 0, zIndex: 30 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ rotate: `${rotate}deg` }}
      className={`relative bg-[#F7F5F0] p-3 md:p-3.5 pb-5 md:pb-6 rounded-xs shadow-polaroid border border-amber-100/50 flex flex-col items-center w-52 sm:w-60 md:w-64 transition-shadow duration-300 hover:shadow-polaroid-hover ${className}`}
    >
      {/* Top Center Decorations */}
      {decoration === 'tape' && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <WashiTape />
        </div>
      )}

      {decoration === 'clip' && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <BinderClip />
        </div>
      )}

      {decoration === 'pin' && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <PinBrad />
        </div>
      )}

      {/* Tape Corners Decoration (Top-Left & Bottom-Right) - As in Card 2 of Image 1 */}
      {decoration === 'tape-corners' && (
        <>
          <div className="absolute -top-3 -left-3 z-20 pointer-events-none transform -rotate-45">
            <WashiTape className="w-16 h-5 bg-blue-200/80 border-blue-300/60" />
          </div>
          <div className="absolute -bottom-3 -right-3 z-20 pointer-events-none transform -rotate-45">
            <WashiTape className="w-16 h-5 bg-blue-200/80 border-blue-300/60" />
          </div>
        </>
      )}

      {/* Optional Card Corner Accent Doodles */}
      {cornerAccent === 'burst-br' && (
        <div className="absolute -bottom-5 -right-5 z-20 pointer-events-none transform rotate-12">
          <RayBurst color="#3B4E7C" />
        </div>
      )}

      {cornerAccent === 'swirl-tl' && (
        <div className="absolute -top-5 -left-5 z-20 pointer-events-none">
          <SparkleSwirl color="#7FA88F" className="w-10 h-8" />
        </div>
      )}

      {/* Polaroid Photo Frame Inner */}
      <div className="w-full aspect-[4/5] bg-sky-100/40 rounded-xs overflow-hidden border border-slate-300/40 shadow-inner relative group">
        <img 
          src={imageSrc} 
          alt={name || role || "Team Member"} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Polaroid Footer / Name Label */}
      <div className="mt-3 text-center flex flex-col items-center justify-center min-h-[40px]">
        {name ? (
          <h3 className="font-script text-2xl md:text-3xl font-semibold text-nss-navy tracking-wide leading-tight">
            {name}
          </h3>
        ) : (
          <span className="font-script text-lg text-slate-400 italic">
            Member Name
          </span>
        )}

        {role && (
          <p className="font-sans text-xs uppercase tracking-widest text-nss-sage-dark font-medium mt-0.5">
            {role}
          </p>
        )}
      </div>
    </motion.div>
  );
}
