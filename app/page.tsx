'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import './globals.css';

const GRID_SIZE = 20;
const CELL_SIZE = 50;
const BOARD_SIZE = GRID_SIZE * CELL_SIZE; // 1000
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 1, y: 0 };
const GAME_SPEED = 120; // milliseconds per frame

type Position = { x: number; y: number };
type Direction = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [nextDirection, setNextDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [hasShownModal, setHasShownModal] = useState(false);
  const [highScore, setHighScore] = useState(0);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const boardContainerRef = useRef<HTMLDivElement>(null);
  const [boardScale, setBoardScale] = useState(1);

  // Generate random food position
  const generateFood = useCallback((currentSnake: Position[]): Position => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  // Check collision with walls or self
  const checkCollision = useCallback((head: Position, body: Position[]): boolean => {
    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      return true;
    }
    // Self collision
    return body.some(segment => segment.x === head.x && segment.y === head.y);
  }, []);

  // Game loop
  useEffect(() => {
    if (isGameOver || isPaused || showModal) {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      return;
    }

    gameLoopRef.current = setInterval(() => {
      setDirection(nextDirection);
      
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + nextDirection.x,
          y: head.y + nextDirection.y,
        };

        // Check collision
        if (checkCollision(newHead, prevSnake.slice(1))) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check if food eaten
        if (newHead.x === food.x && newHead.y === food.y) {
          const newScore = score + 1;
          setScore(newScore);
          
          // Update high score
          if (newScore > highScore) {
            setHighScore(newScore);
            localStorage.setItem('snakeHighScore', newScore.toString());
          }

          // Show modal at score 20
          if (newScore === 20 && !hasShownModal) {
            setShowModal(true);
            setHasShownModal(true);
          }

          setFood(generateFood(newSnake));
          return newSnake;
        }

        // Remove tail if no food eaten
        newSnake.pop();
        return newSnake;
      });
    }, GAME_SPEED);

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [nextDirection, food, isGameOver, isPaused, score, checkCollision, generateFood, highScore, showModal, hasShownModal]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isGameOver) return;

      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
          break;
        case ' ':
          e.preventDefault();
          if (!showModal) setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction, isGameOver, showModal]);

  // Load high score on mount
  useEffect(() => {
    const savedHighScore = localStorage.getItem('snakeHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
  }, []);

  // Scale board to fit right panel (no scroll)
  useEffect(() => {
    const el = boardContainerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      const scale = Math.min(width / BOARD_SIZE, height / BOARD_SIZE, 1);
      setBoardScale(scale);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset game
  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setNextDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setShowModal(false);
    setHasShownModal(false);
  };

  // Continue game after modal
  const continueGame = () => {
    setShowModal(false);
  };

  // Download PDF
  const downloadPDF = () => {
    const link = document.createElement('a');
    link.href = '/tolaura.pdf'; // PDF file in public folder
    link.download = 'to_laura.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="game-container">
      {/* Decorative background elements */}
      <div className="bg-decoration"></div>
      <div className="bg-decoration-2"></div>

      {/* Left: couple picture, title, stats, controls, progress */}
      <div className="game-left">
        <img
          src="/couple-picture.JPG"
          alt="Us"
          className="couple-picture"
        />
        <header className="game-header">
          <h1 className="game-title">

            Hola Laura, este juego es para ti. TE AMO!
          
          </h1>
          <p className="game-subtitle">Llegale al punto 38 por lo menos! Hay una sorpresa para ti!</p>
        </header>

        <div className="stats-bar">
          <div className="stat">
            <span className="stat-label">Score</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat">
            <span className="stat-label">High Score</span>
            <span className="stat-value">{highScore}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Target</span>
            <span className="stat-value">50</span>
          </div>
        </div>

        <div className="controls-info">
          <div className="control-item">
            <span className="control-key">↑ ↓ ← →</span>
            <span className="control-desc">Move</span>
          </div>
          <div className="control-item">
            <span className="control-key">SPACE</span>
            <span className="control-desc">Pause</span>
          </div>
        </div>

        {score < 50 && (
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(score / 50) * 100}%` }}>
              <span className="progress-text">{score}/50</span>
            </div>
          </div>
        )}
      </div>

      {/* Right: game board only */}
      <div className="game-right" ref={boardContainerRef}>
        <div
          className="game-board-scaler"
          style={{
            transform: `scale(${boardScale})`,
            width: BOARD_SIZE,
            height: BOARD_SIZE,
          }}
        >
          <div
            className="game-board"
            style={{
              width: BOARD_SIZE,
              height: BOARD_SIZE,
            }}
          >
            {/* Render snake */}
            {snake.map((segment, index) => (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={index === 0 ? 'snake-head' : 'snake-body'}
                style={{
                  left: segment.x * CELL_SIZE,
                  top: segment.y * CELL_SIZE,
                  width: CELL_SIZE,
                  height: CELL_SIZE,
                }}
              >
                {index === 0 && (
                  <img 
                    src="/laura.png" 
                    alt="Snake Head"
                    className="head-image"
                  />
                )}
              </div>
            ))}

            {/* Render food */}
            <div
              className="food"
              style={{
                left: food.x * CELL_SIZE,
                top: food.y * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
              }}
            >
              <img 
                src="/santi.png" 
                alt="Food"
                className="food-image"
              />
            </div>

            {/* Game Over Overlay */}
            {isGameOver && (
              <div className="overlay">
                <div className="overlay-content">
                  <h2 className="overlay-title">WOW! Buena cosa q sos hermosa! No parece que seas buena en este juego... pero bueno, sigue intentandolo! TE AMO, aunque seas mala en este juego.</h2>
                  <p className="overlay-score">Final Score: {score}</p>
                  {score >= 50 && (
                    <p className="overlay-message">🎉 LLEGASTE A 50! FELICITACIONES!!! 🎉</p>
                  )}
                  <button onClick={resetGame} className="btn btn-primary">
                    Jugar de Nuevo
                  </button>
                </div>
              </div>
            )}

            {/* Pause Overlay */}
            {isPaused && !showModal && (
              <div className="overlay">
                <div className="overlay-content">
                  <h2 className="overlay-title">Paused</h2>
                  <p className="overlay-message">Press SPACE to continue</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Special Modal at Score 38 */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Hola Laura</h2>
            </div>
            <div className="modal-body">
              <p className="modal-message">
                Haz llegado a la puntuación 38, y hay algo que quiero compartir contigo...
              </p>
              <p className="modal-message">
                He escrito una carta. Haz clic abajo para leerla. Te amo. Nunca te lo olvides. 
              </p>
              <div className="modal-actions">
                <button onClick={downloadPDF} className="btn btn-primary btn-large">
                  📄 Baja este PDF. TE AMOOOOO!!!!
                </button>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={continueGame} className="btn btn-secondary">
                Seguir jugando →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
