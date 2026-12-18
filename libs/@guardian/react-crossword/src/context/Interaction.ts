import { createContext, useContext } from 'react';
import type { Coords } from '../@types/crossword';
import type { Direction } from '../@types/Direction';
import type { EntryID } from '../@types/Entry';

export type ClueAction =
	| 'select-clue'
	| 'check-clue'
	| 'reveal-clue'
	| 'clear-clue'
	| 'toggle-anagram'
	| 'close-anagram'
	| 'start-anagram'
	| 'back-anagram'
	| 'shuffle-anagram';

export type CrosswordInteraction =
	| { type: ClueAction; clueId: EntryID }
	| ({
			type: 'select-cell' | 'change-direction';
			clueId: EntryID;
			direction: Direction;
	  } & Coords)
	| { type: 'check-grid' | 'reveal-grid' | 'clear-grid' };

export const InteractionContext = createContext<
	((event: CrosswordInteraction) => void) | undefined
>(undefined);

export const useInteraction = () => useContext(InteractionContext);
