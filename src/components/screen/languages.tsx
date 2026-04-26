'use client';

import { useAtom } from 'jotai';
import { LayoutGrid } from 'lucide-react';
import { motion } from 'motion/react';

import { LANGUAGES } from '../../data/constants';
import { screenAtom } from './atom';
import { Header } from './header';

export function Languages() {
    const [screen, setScreen] = useAtom(screenAtom);

    if (screen.id !== 'language') return null;

    return (
        <motion.section
            key={screen.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-8"
        >
            <Header title="Hello, Language Learner" desc="Pick a script to start your journey." />

            <div className="grid gap-4">
                {LANGUAGES.map((language) => (
                    <button
                        key={language.id}
                        onClick={() => setScreen({ id: 'characters', language })}
                        className="group relative w-full text-left p-8 rounded-4xl bg-paper shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-ink/5 overflow-hidden"
                    >
                        <div className={`absolute top-0 right-0 w-48 h-48 bg-linear-to-br ${language.color} opacity-5 group-hover:opacity-10 transition-opacity blur-3xl`} />
                        <div className="relative flex justify-between items-end">
                            <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1 block">
                                {language.name}
                            </span>
                            <h3 className="text-3xl font-serif text-ink tracking-tight">
                                {language.nativeName}
                            </h3>
                            <p className="text-sm text-ink/50 mt-2 line-clamp-1 italic">
                                {language.description}
                            </p>
                            </div>
                            <LayoutGrid className="text-ink/20 group-hover:text-accent transition-colors" />
                        </div>
                    </button>
                ))}
            </div>
        </motion.section>
    );
}
