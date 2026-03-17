import React from 'react';
import { FaQuestion } from 'react-icons/fa';

function Card({ card, isFlipped, isMatched, onFlip }) {
    const handleClick = () => {
        if (!isFlipped && !isMatched) {
            onFlip(card.id);
        }
    };

    const isOpen = isFlipped || isMatched;
    const IconComponent = card.icon;

    return (
        <div 
            onClick={handleClick} 
            className={`relative w-20 h-24 cursor-pointer perspective-1000 transition-all duration-500 transform
            ${isOpen ? '[transform:rotateY(180deg)]' : 'hover:scale-105 hover:-translate-y-1'}`}
        >
            <div className={`absolute inset-0 w-full h-full rounded-2xl transition-all duration-500 [transform-style:preserve-3d] shadow-xl
                ${isOpen ? '[transform:rotateY(180deg)]' : ''}`}>
                
                {/* Sisi Belakang (Tertutup) */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-indigo-500 to-purple-700 rounded-2xl flex items-center justify-center [backface-visibility:hidden] border-2 border-white/20">
                    <FaQuestion className="text-white/40 text-2xl" />
                </div>

                {/* Sisi Depan (Terbuka) */}
                <div className={`absolute inset-0 w-full h-full bg-white rounded-2xl flex items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)] border-2
                    ${isMatched ? 'border-green-400' : 'border-white'}`}>
                    <span className={isMatched ? 'animate-pulse' : 'animate-bounce-once'}>
                        <IconComponent style={{ color: card.color }} className="text-4xl" />
                    </span>
                </div>
            </div>
        </div>
    );
}

export default Card;