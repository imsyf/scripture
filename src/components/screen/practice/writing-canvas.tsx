import { useRef, useEffect, useState, useImperativeHandle } from 'react';

interface WritingCanvasProps {
  onCapture: (base64: string) => void;
  onClear: () => void;
  targetChar: string;
  isAnalyzing: boolean;
  ref?: React.Ref<{ clear: () => void }>;
}

export const WritingCanvas: React.FC<WritingCanvasProps> = ({ onCapture, onClear, targetChar, isAnalyzing, ref }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const container = containerRef.current;
      if (!container) return;
      
      const size = Math.min(container.clientWidth, container.clientHeight);
      canvas.width = size;
      canvas.height = size;
      
      // Clear with white background for AI vision stability
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Set line style
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Draw faint ghost of character
      ctx.font = `${size * 0.7}px "Inter", sans-serif`;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(targetChar, size / 2, size / 2);
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [targetChar]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (isAnalyzing) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0]!.clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0]!.clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || isAnalyzing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0]!.clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0]!.clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    e.preventDefault();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Redraw faint ghost
    const size = canvas.width;
    ctx.font = `${size * 0.7}px "Inter", sans-serif`;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(targetChar, size / 2, size / 2);
    
    // Reset brush for next stroke
    ctx.strokeStyle = '#1e293b';

    onClear();
  };

  const handleCapture = () => {
    if (!canvasRef.current) return;
    const base64 = canvasRef.current.toDataURL('image/png');
    onCapture(base64);
  };

  useImperativeHandle(ref, () => ({
    clear,
  }), []);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-sm mx-auto">
      <div 
        ref={containerRef}
        className="w-full aspect-square bg-[radial-gradient(circle,#fcfcfc_0%,#f7f7f7_100%)] rounded-2xl shadow-xl border border-dashed border-slate-300 overflow-hidden touch-none relative"
      >
        {/* Guide lines from theme */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-full h-px bg-ink/5 absolute" />
          <div className="w-px h-full bg-ink/5 absolute" />
        </div>

        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseOut={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="w-full h-full cursor-crosshair relative z-10"
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4 w-full px-4">
        <button
          onClick={clear}
          className="px-6 py-4 bg-beige text-ink font-bold rounded-full active:scale-95 transition-transform border border-ink/5"
        >
          Clear
        </button>
        <button
          onClick={handleCapture}
          disabled={isAnalyzing}
          className="px-6 py-4 bg-ink text-white font-bold rounded-full shadow-lg active:scale-95 disabled:opacity-50 transition-all"
        >
          {isAnalyzing ? 'Analyzing...' : 'Check'}
        </button>
      </div>
    </div>
  );
};
