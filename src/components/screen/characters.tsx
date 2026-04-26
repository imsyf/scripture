'use client';

import { useAtom } from 'jotai';
import { motion } from 'motion/react';

import { screenAtom } from './atom';
import { Header } from './header';

export function Characters() {
    const [screen, setScreen] = useAtom(screenAtom);

    if (screen.id !== 'characters') return null;

    return (
        <motion.section
            key={screen.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
        >
            <Header title={`${screen.language.name} Letters`} desc="Choose a character to practice writing." />

            <div className="grid gap-4">
                <div className="grid grid-cols-3 gap-4">
                    {screen.language.characters.map((character) => (
                        <button
                            key={character.id}
                            onClick={() => setScreen({ id: 'practice', language: screen.language, character })}
                            className="aspect-square bg-paper border border-ink/5 rounded-3xl flex flex-col items-center justify-center gap-1 shadow-sm hover:shadow-md hover:border-accent/20 active:scale-95 transition-all"
                        >
                            <span className="text-4xl font-serif leading-none">{character.char}</span>
                            <span className="text-[10px] font-bold text-ink/30 uppercase tracking-widest">
                                {character.pronunciation}
                            </span>
                        </button>
                    ))}
              </div>
            </div>
        </motion.section>
    );
}
