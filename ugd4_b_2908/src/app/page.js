'use client';
import React, { useState, useEffect } from 'react';
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaGhost, FaIceCream, FaBomb, FaRocket } from 'react-icons/fa';

const ALL_ICONS = [
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaLemon, color: '#eab308' },
  { icon: FaHeart, color: '#ec4899' },
  { icon: FaStar, color: '#f97316' },
  { icon: FaGhost, color: '#a855f7' },
  { icon: FaIceCream, color: '#3b82f6' },
  { icon: FaBomb, color: '#4b5563' },
  { icon: FaRocket, color: '#10b981' },
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function Home() {
  const [difficulty, setDifficulty] = useState(4);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const createCards = (pairCount) => {
    const selectedIcons = ALL_ICONS.slice(0, pairCount);
    const paired = selectedIcons.flatMap((item, index) => [
      { id: index * 2, icon: item.icon, color: item.color, pairId: index },
      { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
    ]);
    return shuffleArray(paired);
  };

  // Timer Logic
  useEffect(() => {
    let interval = null;
    if (isActive && matchedCards.length < difficulty * 2) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, matchedCards, difficulty]);

  useEffect(() => {
    resetGame();
  }, [difficulty]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      if (!isActive) setIsActive(true); 
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);
      setMoves(prev => prev + 1);

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        const timer = setTimeout(() => setFlippedCards([]), 800);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards]);

  const handleCardFlip = (id) => {
    if (flippedCards.length < 2 && !flippedCards.includes(id) && !matchedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const resetGame = () => {
    setCards(createCards(difficulty));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setSeconds(0);
    setIsActive(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1e1b4b] p-4 transition-colors duration-500">
      <h1 className="text-4xl font-extrabold mb-8 text-white drop-shadow-md flex items-center gap-3">
        <GiCardJoker className="text-yellow-400 animate-pulse" />
        Memory Card
      </h1>

      {/* Difficulty Selector */}
      <div className="flex gap-2 mb-6 bg-white/5 p-2 rounded-2xl">
        {[4, 6, 8].map((level) => (
          <button
            key={level}
            onClick={() => setDifficulty(level)}
            className={`px-4 py-2 rounded-xl font-bold transition-all ${
              difficulty === level 
              ? 'bg-yellow-400 text-indigo-900 shadow-lg scale-105' 
              : 'text-white hover:bg-white/10'
            }`}
          >
            {level === 4 ? 'Easy (4)' : level === 6 ? 'Medium (6)' : 'Hard (8)'}
          </button>
        ))}
      </div>

      <ScoreBoard
        moves={moves}
        matchedCount={matchedCards.length / 2}
        totalPairs={difficulty}
        onReset={resetGame}
        seconds={seconds}
      />

      <div className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] shadow-2xl border border-white/10">
        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
          difficulty={difficulty}
        />
      </div>
    </div>
  );
}