import React from 'react';
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt, FaRedo } from 'react-icons/fa';

function ScoreBoard({ moves, matchedCount, totalPairs, onReset, seconds }) {
    const isGameComplete = matchedCount === totalPairs;

    // Helper to format time 0:00
    const formatTime = (time) => {
        const mins = Math.floor(time / 60);
        const secs = time % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="text-center mb-6">
            <div className="flex justify-center gap-4 mb-6">
                {/* Timer Box - Sesuai ketentuan di samping percobaan */}
                <div className="bg-white/10 backdrop-blur-md w-28 py-3 rounded-2xl border border-white/5">
                    <p className="text-[10px] uppercase tracking-widest text-indigo-300 flex items-center justify-center gap-1 mb-1">
                        <FaClock /> Waktu
                    </p>
                    <p className="text-2xl font-black text-white">{formatTime(seconds)}</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md w-28 py-3 rounded-2xl border border-white/5">
                    <p className="text-[10px] uppercase tracking-widest text-indigo-300 flex items-center justify-center gap-1 mb-1">
                        <FaMousePointer /> Percobaan
                    </p>
                    <p className="text-2xl font-black text-white">{moves}</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md w-28 py-3 rounded-2xl border border-white/5">
                    <p className="text-[10px] uppercase tracking-widest text-indigo-300 flex items-center justify-center gap-1 mb-1">
                        <FaCheck /> Ditemukan
                    </p>
                    <p className="text-2xl font-black text-white">{matchedCount}/{totalPairs}</p>
                </div>
            </div>

            {isGameComplete && (
                <div className="bg-green-500/20 text-green-300 p-4 rounded-xl mb-4 border border-green-500/30 animate-bounce">
                    Selamat! Selesai dalam waktu {formatTime(seconds)} dengan {moves} percobaan!
                </div>
            )}

            <button
                onClick={onReset}
                className="px-8 py-3 bg-yellow-400 text-indigo-900 font-black rounded-full hover:bg-yellow-300
                transition-all duration-300 shadow-[0_0_20px_rgba(250,204,21,0.3)] flex items-center gap-2 mx-auto active:scale-95"
            >
                {isGameComplete ? <FaRedo /> : <FaSyncAlt />}
                {isGameComplete ? 'Main Lagi' : 'Acak Ulang'}
            </button>
        </div>
    );
}

export default ScoreBoard;