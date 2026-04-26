'use client';

import { useAtom } from 'jotai';
import { motion } from 'motion/react';

import { CheckCircle2, Info, LayoutGrid, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState, useTransition } from 'react';
import { screenAtom } from '../atom';
import { analyzeHandwriting } from './analyze-handwriting';
import { Feedback } from './feedback';
import { WritingCanvas } from './writing-canvas';

export function Practice() {
    const [screen] = useAtom(screenAtom);

    if (screen.id !== 'practice') return null;

    return (
        <motion.section
            key={screen.id}
            initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="space-y-8"
        >
            <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sage/10 text-sage rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
                    Practicing {screen.language.name}
                </div>
                <h2 className="text-8xl font-serif leading-none mb-4">{screen.character.char}</h2>
                <div className="flex items-center justify-center gap-4 text-ink/50">
                    <span className="text-xl font-serif italic uppercase tracking-widest">{screen.character.pronunciation}</span>
                    {screen.character.meaning && (
                        <>
                            <span className="w-1.5 h-1.5 bg-ink/5 rounded-full" />
                            <span className="text-xl font-serif italic">"{screen.character.meaning}"</span>
                        </>
                    )}
                </div>
            </div>

            <UserInput
                language={screen.language.name}
                targetChar={screen.character.char}
            />
        </motion.section>
    );
}

function UserInput({ targetChar, language }: Pick<React.ComponentProps<typeof WritingCanvas>, 'targetChar'> & { language: string }) {
    const [feedback, setFeedback] = useState<Feedback | null>(null);
    const [isAnalyzing, startTransition] = useTransition();

    const canvasRef = useRef<{ clear: () => void }>(null);
    const tryAgainRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (feedback) {
            tryAgainRef.current?.scrollIntoView();
        }
    }, [feedback]);

    return (
        <>
            <WritingCanvas
                ref={canvasRef}
                targetChar={targetChar}
                isAnalyzing={isAnalyzing}
                onClear={() => setFeedback(null)}
                onCapture={(base64Image) => {
                    setFeedback(null);
                    startTransition(async () => {
                        try {
                            setFeedback(await analyzeHandwriting({ char: targetChar, base64Image, language  }));
                        } catch (error) {
                            alert('Something went wrong');
                        }
                    })
                }}
            />

            {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-8 bg-paper rounded-[2.5rem] shadow-2xl border border-ink/5 space-y-8"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xl font-serif italic flex items-center gap-2">
                      <CheckCircle2 className="text-sage" />
                      Analysis Results
                    </h4>
                    <div className="px-5 py-2.5 bg-ink text-white rounded-full font-black text-xl">
                      {feedback.score}%
                    </div>
                  </div>

                  <div className="grid gap-6">
                    <div className="flex gap-4 items-start">
                      <div className="p-2.5 bg-beige rounded-full text-ink/30">
                        <LayoutGrid size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-ink/40 uppercase tracking-widest mb-1">Accuracy</p>
                        <p className="text-ink/80 leading-relaxed font-medium">{feedback.accuracy}</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="p-2.5 bg-beige rounded-full text-ink/30">
                        <RotateCcw size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-ink/40 uppercase tracking-widest mb-1">Strokes</p>
                        <p className="text-ink/80 leading-relaxed font-medium">{feedback.strokes}</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="p-2.5 bg-beige rounded-full text-ink/30">
                        <Info size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-ink/40 uppercase tracking-widest mb-1">Overall</p>
                        <p className="text-accent italic font-serif text-lg leading-relaxed">{feedback.overall}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    ref={tryAgainRef}
                    onClick={() => {
                        canvasRef.current?.clear();
                        setFeedback(null);
                    }}
                    className="w-full py-5 bg-ink text-paper font-bold rounded-full hover:bg-ink/90 active:scale-[0.98] transition-all shadow-lg"
                  >
                    Try Again
                  </button>
                </motion.div>
              )}
        </>
    );
}
