import { log } from '@guardian/libs';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createContext, type ReactNode, useContext } from 'react';
import type { LocalStorageOptions } from 'use-local-storage-state';
import useLocalStorageState from 'use-local-storage-state';
import type { CAPICrossword } from '../@types/CAPI';
import type { Dimensions, Progress } from '../@types/crossword';
import { getNewProgress } from '../utils/getNewProgress';
import type { ProgressSummary } from '../utils/getProgressSummary';
import { getProgressSummary } from '../utils/getProgressSummary';
import { useData } from './Data';

/**
 * Describes a change the reader made to the grid.
 */
export type ProgressChange = ProgressSummary & {
	/** The new state of the grid (See `Progress`) */
	progress: Progress;
};

export const serializer: LocalStorageOptions<unknown>['serializer'] = {
	stringify: (_) => JSON.stringify({ value: _ }),
	parse: (_) => (JSON.parse(_) as { value: unknown }).value,
};

const isValid = (
	progress: unknown,
	{ dimensions }: { dimensions: Dimensions },
): progress is Progress => {
	//check if progress is an array
	if (!Array.isArray(progress)) {
		log('dotcom', 'Invalid crossword progress - progress is not an array');
		return false;
	}

	//check if progress is an array of length dimensions.cols
	if (progress.length !== dimensions.cols) {
		log(
			'dotcom',
			'Invalid crossword progress - progress is not an array of length dimensions.cols',
		);
		return false;
	}

	//check if each row is an array
	if (!progress.every((row) => Array.isArray(row))) {
		log('dotcom', 'Invalid crossword progress - each row is not an array');
		return false;
	}

	//check if each row is of length dimensions.rows
	if (!progress.every((row) => row.length === dimensions.rows)) {
		log(
			'dotcom',
			'Invalid crossword progress - each row is not of length dimensions.rows',
		);
		return false;
	}

	return true;
};

/**
 * Gets a valid `Progress` instance for a crossword.
 *
 * Return the first of the following that validates:
 * - a user-provided `progress`
 * - a saved instance from local storage
 * - a fresh, empty one
 */
const getInitialProgress = ({
	userProgress,
	dimensions,
}: {
	id: CAPICrossword['id'];
	dimensions: Dimensions;
	userProgress?: Progress;
}) => {
	if (isValid(userProgress, { dimensions })) {
		return userProgress;
	}

	return getNewProgress(dimensions);
};

type Context = {
	progress: Progress;
	updateProgress: (newProgress: Progress) => void;
	isStored: boolean;
};

// During hydration the storage hook returns its server snapshot first.
const serverProgress: Progress = [];

const ProgressContext = createContext<Context | undefined>(undefined);

export const ProgressProvider = ({
	children,
	id,
	dimensions,
	progress: userProgress,
	restoreCompleted,
	onProgressChange,
	onProgressRestore,
}: {
	id: CAPICrossword['id'];
	dimensions: Dimensions;
	progress?: Progress;
	restoreCompleted?: boolean;
	onProgressChange?: (change: ProgressChange) => void;
	onProgressRestore?: (state: ProgressChange) => void;
	children: ReactNode;
}) => {
	const { cells, solutionAvailable } = useData();

	const [hasEdited, setHasEdited] = useState(false);
	const restored = useMemo(() => {
		if (!restoreCompleted || hasEdited || !solutionAvailable) {
			return undefined;
		}
		const grid = getNewProgress(dimensions);
		for (const cell of cells.values()) {
			if (!cell.group) {
				continue;
			}
			if (!cell.solution) {
				return undefined;
			}
			grid[cell.x]![cell.y] = cell.solution;
		}
		return grid;
	}, [restoreCompleted, hasEdited, solutionAvailable, dimensions, cells]);

	const defaultValue = getInitialProgress({ id, dimensions, userProgress });

	// The localStorage state (managed by useLocalStorageState) does not use React state
	// so updates to it do not always trigger a re-render - this behavior is particularly noticeable in Preact.
	// To ensure the UI is kept up-to-date, we maintain a separate React state (`progress`) that mirrors
	// the localStorage state and forces the necessary re-renders.
	const [progress, setProgress] = useState(defaultValue);
	// Make local storage compatible with prev versions
	const [storedProgress, setStoredProgress, rest] =
		useLocalStorageState<Progress>(`crosswords.${id}`, {
			defaultValue,
			defaultServerValue: serverProgress,
			serializer,
		});

	// Stores a progress without telling the consumer. Used for state the
	// reader did not change: restoring from, or resetting, local storage.
	const applyProgress = useCallback(
		(newProgress: Progress) => {
			setStoredProgress(newProgress);
			setProgress(newProgress);
		},
		[setStoredProgress],
	);

	// Stores a progress the reader changed and tells the consumer.
	const updateProgress = useCallback(
		(newProgress: Progress) => {
			setHasEdited(true);
			applyProgress(newProgress);
			onProgressChange?.({
				progress: newProgress,
				...getProgressSummary({
					cells,
					progress: newProgress,
					solutionAvailable,
				}),
			});
		},
		[applyProgress, cells, onProgressChange, solutionAvailable],
	);

	useEffect(() => {
		if (storedProgress === serverProgress) {
			return;
		}
		if (isValid(storedProgress, { dimensions })) {
			// eslint-disable-next-line react-hooks/set-state-in-effect -- TODO: investigate how to fix this
			setProgress(storedProgress);
		} else {
			applyProgress(defaultValue);
		}
	}, [defaultValue, dimensions, storedProgress, applyProgress]);

	// A restored board is not a reader edit. In particular it must never trigger a save.
	const lastRestore = useRef<{ id: string; solved: boolean }>();
	useEffect(() => {
		if (!onProgressRestore || storedProgress === serverProgress || hasEdited) {
			return;
		}
		const solved = restored !== undefined;
		if (
			lastRestore.current?.id === id &&
			lastRestore.current.solved === solved
		) {
			return;
		}
		const board = restored ?? storedProgress;
		if (!isValid(board, { dimensions })) {
			return;
		}
		lastRestore.current = { id, solved };
		onProgressRestore({
			progress: board,
			...getProgressSummary({ cells, progress: board, solutionAvailable }),
		});
	}, [
		id,
		dimensions,
		cells,
		solutionAvailable,
		hasEdited,
		storedProgress,
		restored,
		onProgressRestore,
	]);

	const contextValue = useMemo(
		() => ({
			progress: restored ?? progress,
			updateProgress,
			isStored: rest.isPersistent,
		}),
		[restored, progress, updateProgress, rest.isPersistent],
	);

	return (
		<ProgressContext.Provider value={contextValue}>
			{children}
		</ProgressContext.Provider>
	);
};

export const useProgress = () => {
	const context = useContext(ProgressContext);

	if (!context) {
		throw new Error(
			'ProgressContext does not exist. Have you used a Crossword subcomponent outside a Crossword component?',
		);
	}

	return context;
};
