import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import { quick } from '../../stories/formats/quick';
import { Crossword } from './Crossword';

it('reports explicit clue and grid actions only once, after confirmation', () => {
	Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
	const container = document.createElement('div');
	document.body.appendChild(container);
	const root = createRoot(container);
	const report = jest.fn();
	const restore = jest.fn();
	const click = (selector: string) =>
		act(() => container.querySelector<HTMLElement>(selector)!.click());
	try {
		act(() =>
			root.render(
				<Crossword
					data={quick}
					onInteraction={report}
					onProgressRestore={restore}
				/>,
			),
		);
		expect(restore).toHaveBeenCalledTimes(1);
		expect(report).not.toHaveBeenCalled();
		const clueId =
			container.querySelector<HTMLElement>('[data-entry-id]')!.dataset.entryId;
		click('[data-entry-id]');
		click('[data-testid="reveal-this"]');
		click('[data-testid="check-this"]');
		click('[data-testid="clear-this"]');
		click('[data-testid="reveal-all"]');
		expect(report.mock.calls).toEqual([
			[{ type: 'select-clue', clueId }],
			[{ type: 'reveal-clue', clueId }],
			[{ type: 'check-clue', clueId }],
			[{ type: 'clear-clue', clueId }],
		]);
		click('[data-testid="reveal-all"]');
		expect(report).toHaveBeenCalledTimes(5);
		expect(report).toHaveBeenLastCalledWith({ type: 'reveal-grid' });

		// 5 across and 1 down intersect at (3, 1).
		const crossing = container.querySelector<HTMLInputElement>(
			'[data-x="3"][data-y="1"] input',
		)!;
		const press = () =>
			act(() => {
				crossing.dispatchEvent(
					new MouseEvent('pointerdown', { bubbles: true }),
				);
				crossing.focus();
			});
		report.mockClear();
		press();
		press();
		expect(report.mock.calls).toEqual([
			[
				{
					type: 'select-cell',
					x: 3,
					y: 1,
					clueId: '5-across',
					direction: 'across',
				},
			],
			[
				{
					type: 'change-direction',
					x: 3,
					y: 1,
					clueId: '1-down',
					direction: 'down',
				},
			],
		]);
		expect(restore).toHaveBeenCalledTimes(1);
	} finally {
		act(() => root.unmount());
		container.remove();
		localStorage.removeItem(`crosswords.${quick.id}`);
		Reflect.deleteProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT');
	}
});
