import { AnimatePresence } from 'motion/react';

import { Nav } from '../components/nav';
import { Providers } from '../components/providers';
import { Characters } from '../components/screen/characters';
import { Languages } from '../components/screen/languages';
import { Practice } from '../components/screen/practice';

export default function HomePage() {
	return (
		<Providers>
			<Nav />
			<main className="max-w-xl mx-auto px-6 py-8 pb-32">
				<AnimatePresence mode="wait">
					<Languages />
					<Characters />
					<Practice />
				</AnimatePresence>
			</main>
		</Providers>
	);
}

export const getConfig = async () => ({
  render: "static",
});
