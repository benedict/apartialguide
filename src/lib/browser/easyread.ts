type Store = Pick<Storage, 'getItem' | 'setItem'>;

/** Where the reader's choice of Easy Read is kept in their browser. */
export const EASY_READ_KEY = 'a-partial-guide:easy-read';

const browserStore = (): Store | undefined => {
	try {
		return globalThis.localStorage;
	} catch {
		return undefined;
	}
};

/** Whether the reader asked for Easy Read, kept in their browser; off, if they never did. */
export function loadEasyRead(store: Store | undefined = browserStore()): boolean {
	try {
		return store?.getItem(EASY_READ_KEY) === 'on';
	} catch {
		return false;
	}
}

/** Keeps the reader's choice of Easy Read in their browser, if it will keep anything. */
export function saveEasyRead(on: boolean, store: Store | undefined = browserStore()): void {
	try {
		store?.setItem(EASY_READ_KEY, on ? 'on' : 'off');
	} catch {
		// A browser that keeps nothing tells the walk as Guide does next time.
	}
}
