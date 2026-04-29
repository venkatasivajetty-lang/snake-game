import React, { useEffect, useRef, useState, useCallback } from 'react';
import { cn } from '../lib/utils';

interface Point {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onScoreChange?: (score: number) => void;
  accentColor?: string;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export const SnakeGame: React.FC<SnakeGameProps> = ({ 
  onScoreChange, 
  accentColor = '#06b6d4' 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const gameLoopRef = useRef<number>();

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    const newFood = generateFood(INITIAL_SNAKE);
    setFood(newFood);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    onScoreChange?.(0);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || gameOver) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        setIsPaused(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        const nextScore = score + 10;
        setScore(nextScore);
        onScoreChange?.(nextScore);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isPaused, gameOver, score, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const loop = () => {
      moveSnake();
      gameLoopRef.current = window.setTimeout(() => {
        requestAnimationFrame(loop);
      }, 150);
    };

    gameLoopRef.current = window.setTimeout(() => {
      requestAnimationFrame(loop);
    }, 150);

    return () => {
      if (gameLoopRef.current) clearTimeout(gameLoopRef.current);
    };
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear board
    ctx.fillStyle = '#09090b'; // zinc-950
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = '#00ffff11';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00ffff' : '#00ffff88';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00ffff';
      
      const padding = 1;
      ctx.fillRect(
        segment.x * size + padding,
        segment.y * size + padding,
        size - padding * 2,
        size - padding * 2
      );

      // Glitch effect on head occasionally
      if (index === 0 && Math.random() > 0.95) {
        ctx.fillStyle = '#ff00ff';
        ctx.fillRect(
          segment.x * size - 5,
          segment.y * size + 2,
          size,
          2
        );
      }
      ctx.shadowBlur = 0;
    });

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      food.x * size + size / 2,
      food.y * size + size / 2,
      size / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food, accentColor]);

  return (
    <div className="relative group">
      <div 
        className="absolute -inset-4 opacity-20 pointer-events-none"
        style={{ backgroundColor: '#00ffff', filter: 'blur(30px)' }}
      />
      <div className="relative bg-black border-4 border-cyan-400 overflow-hidden shadow-[0_0_50px_rgba(0,255,255,0.2)]">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="w-full h-full max-w-[400px] aspect-square block image-render-pixel"
        />
        
        {(isPaused || gameOver) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-6 text-center">
            {gameOver ? (
              <>
                <h2 className="text-4xl font-digital text-fuchsia-500 mb-4 tracking-tighter glitch">CORE_BREACH</h2>
                <p className="text-cyan-900 mb-8 font-mono text-[10px] uppercase tracking-[0.4em]">FAILURE_ID: {score}</p>
                <button
                  onClick={resetGame}
                  className="px-10 py-4 bg-cyan-400 text-black font-black hover:bg-fuchsia-500 transition-colors uppercase tracking-widest text-[10px] glitch-border"
                >
                  RE_INITIALIZE
                </button>
              </>
            ) : (
              <>
                <h2 className="text-4xl font-digital text-cyan-400 mb-4 tracking-tighter">SUSPENDED</h2>
                <p className="text-cyan-900 mb-8 font-mono text-[10px] uppercase tracking-[0.4em]">WAITING_FOR_USER_INPUT</p>
                <button
                  onClick={() => setIsPaused(false)}
                  className="px-10 py-4 bg-cyan-400 text-black font-black hover:bg-white transition-colors uppercase tracking-widest text-[10px]"
                >
                  RESUME_PULSE
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
