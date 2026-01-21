import React, { useRef, useEffect, useState } from 'react';

const GravityPainter = () => {
  const canvasRef = useRef(null);
  const [particles, setParticles] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [gravity, setGravity] = useState(0.3);
  const [color, setColor] = useState('#ff6b6b');
  const [brushSize, setBrushSize] = useState(5);
  const [particleCount, setParticleCount] = useState(5);
  const [trailLength, setTrailLength] = useState(0.05);
  const [explosionMode, setExplosionMode] = useState(false);
  const [rainbowMode, setRainbowMode] = useState(false);
  const [magnetMode, setMagnetMode] = useState(false);
  const [magnetPos, setMagnetPos] = useState({ x: 400, y: 300 });
  const animationRef = useRef(null);
  const hueRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;

    const animate = () => {
      ctx.fillStyle = `rgba(0, 0, 0, ${trailLength})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (rainbowMode) {
        hueRef.current = (hueRef.current + 1) % 360;
      }

      setParticles(prev => {
        return prev.filter(p => {
          // Apply magnet force
          if (magnetMode) {
            const dx = magnetPos.x - p.x;
            const dy = magnetPos.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 0 && dist < 500) {
              const force = 200 / (dist + 10);
              p.vx += (dx / dist) * force * 0.05;
              p.vy += (dy / dist) * force * 0.05;
            }
          }

          p.vy += gravity;
          p.x += p.vx;
          p.y += p.vy;

          // Bounce off bottom
          if (p.y > canvas.height - p.size) {
            p.y = canvas.height - p.size;
            p.vy *= -0.7;
            p.vx *= 0.95;
          }

          // Bounce off top
          if (p.y < p.size) {
            p.y = p.size;
            p.vy *= -0.7;
          }

          // Bounce off sides
          if (p.x < p.size || p.x > canvas.width - p.size) {
            p.vx *= -0.7;
            p.x = Math.max(p.size, Math.min(canvas.width - p.size, p.x));
          }

          p.life--;
          p.alpha = p.life / 200;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          if (p.color.startsWith('hsl')) {
            const hslMatch = p.color.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
            if (hslMatch) {
              ctx.fillStyle = `hsla(${hslMatch[1]}, ${hslMatch[2]}%, ${hslMatch[3]}%, ${p.alpha})`;
            } else {
              ctx.fillStyle = p.color;
            }
          } else {
            ctx.fillStyle = p.color.replace(')', `, ${p.alpha})`).replace('rgb', 'rgba');
          }
          ctx.fill();

          return p.life > 0 && Math.abs(p.vy) > 0.1;
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gravity, trailLength, magnetMode, magnetPos, rainbowMode]);

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (magnetMode) {
      setMagnetPos({ x, y });
    }

    if (!isDrawing) return;

    const newParticles = [];
    if (rainbowMode) {
      hueRef.current = (hueRef.current + 2) % 360;
    }
    const currentColor = rainbowMode ? `hsl(${hueRef.current}, 100%, 60%)` : color;

    for (let i = 0; i < particleCount; i++) {
      if (explosionMode) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const speed = 5 + Math.random() * 3;
        newParticles.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * brushSize + 2,
          color: currentColor,
          life: 200,
          alpha: 1
        });
      } else {
        newParticles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          size: Math.random() * brushSize + 2,
          color: currentColor,
          life: 200,
          alpha: 1
        });
      }
    }
    setParticles(prev => [...prev, ...newParticles]);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setParticles([]);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'gravity-painting.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4">
      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Gravity Painter</h1>
        <p className="text-gray-400">Click and drag to paint with physics!</p>
      </div>
      
      <canvas
        ref={canvasRef}
        onMouseDown={() => setIsDrawing(true)}
        onMouseUp={() => setIsDrawing(false)}
        onMouseLeave={() => setIsDrawing(false)}
        onMouseMove={handleMouseMove}
        className="border-4 border-gray-700 rounded-lg cursor-crosshair bg-black"
      />

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-800 p-4 rounded-lg max-w-4xl">
        <div className="flex flex-col">
          <label className="text-white text-sm mb-1">Gravity: {gravity.toFixed(1)}</label>
          <input
            type="range"
            min="-1"
            max="1"
            step="0.1"
            value={gravity}
            onChange={(e) => setGravity(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-white text-sm mb-1">Brush Size: {brushSize}</label>
          <input
            type="range"
            min="1"
            max="15"
            step="1"
            value={brushSize}
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-white text-sm mb-1">Particles: {particleCount}</label>
          <input
            type="range"
            min="1"
            max="20"
            step="1"
            value={particleCount}
            onChange={(e) => setParticleCount(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-white text-sm mb-1">Trail Fade</label>
          <input
            type="range"
            min="0.01"
            max="0.2"
            step="0.01"
            value={trailLength}
            onChange={(e) => setTrailLength(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-white text-sm mb-1">Color</label>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            disabled={rainbowMode}
            className="w-full h-8 rounded cursor-pointer disabled:opacity-50"
          />
        </div>

        <div className="flex items-center">
          <label className="text-white text-sm flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={explosionMode}
              onChange={(e) => setExplosionMode(e.target.checked)}
              className="mr-2"
            />
            Explosion Mode
          </label>
        </div>

        <div className="flex items-center">
          <label className="text-white text-sm flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={rainbowMode}
              onChange={(e) => setRainbowMode(e.target.checked)}
              className="mr-2"
            />
            Rainbow Mode
          </label>
        </div>

        <div className="flex items-center">
          <label className="text-white text-sm flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={magnetMode}
              onChange={(e) => setMagnetMode(e.target.checked)}
              className="mr-2"
            />
            Magnet Mode
          </label>
        </div>
      </div>

      <div className="mt-4 flex gap-4">
        <button
          onClick={handleClear}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded transition-colors"
        >
          Clear Canvas
        </button>
        <button
          onClick={handleSave}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded transition-colors"
        >
          Save Image
        </button>
      </div>

      {magnetMode && (
        <p className="text-gray-400 text-sm mt-2">Move your mouse to control the magnet force</p>
      )}
    </div>
  );
};

export default GravityPainter;