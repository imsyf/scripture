'use client';

import { useAtom } from 'jotai';

import { screenAtom } from './screen/atom';
import { ChevronLeft } from 'lucide-react';

export const Nav = () => {
    const [screen, setScreen] = useAtom(screenAtom);

	return (
		<nav className="sticky top-0 z-30 bg-paper/60 backdrop-blur-xl border-b border-ink/5 px-6 h-16 flex items-center gap-3">
			<button
				className={`p-2 hover:bg-beige rounded-full transition-all ${screen.id === 'language' ? 'hidden' : 'visible'}`}
				onClick={() => {
					setScreen((prev) => {
						switch (prev.id) {
							case 'characters': {
								return { id: 'language' }
							}
							case 'practice': {
								return { id: 'characters', language: prev.language }
							}
							default: {
								return prev;
							}
						}
					})
				}}
            >
              	<ChevronLeft size={20} />
            </button>
			
			<h1 className="text-xl font-black tracking-tight text-accent">Scripture</h1>
		</nav>
	);
}
