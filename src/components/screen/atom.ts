import { atom } from 'jotai';

import { LANGUAGES, type Character, type Language } from '../../data/constants';

export const screenAtom = atom<
    | { id: 'language' }
    | { id: 'characters', language: Language }
    | { id: 'practice', language: Language, character: Character }
>({ id: 'language' });
