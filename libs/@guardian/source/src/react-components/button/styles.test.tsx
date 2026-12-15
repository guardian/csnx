import { css } from '@emotion/react';
import { from, height, width } from '../../foundations';
import type { SharedButtonProps } from './@types/SharedButtonProps';
import { buttonStyles } from './styles';

const withoutWhitespace = (value: string) => value.replace(/\s+/g, '');

const stylesFor = (props: SharedButtonProps): string =>
	withoutWhitespace(css(buttonStyles(props)({})).styles);

const fromDesktop = withoutWhitespace(from.desktop);
const fromTablet = withoutWhitespace(from.tablet);

describe('buttonStyles size', () => {
	it('applies a single size at all breakpoints', () => {
		const styles = stylesFor({ size: 'small' });

		expect(styles).toContain(`height:${height.ctaSmall}px`);
		expect(styles).not.toContain('@media');
	});

	it('uses the mobile size as the base for a responsive size', () => {
		const styles = stylesFor({ size: { mobile: 'small' } });

		expect(styles).toContain(`height:${height.ctaSmall}px`);
		expect(styles).not.toContain('@media');
	});

	it('uses the default size below the smallest breakpoint given', () => {
		const styles = stylesFor({ size: { desktop: 'small' } });
		const desktopStart = styles.indexOf(fromDesktop);

		expect(desktopStart).toBeGreaterThan(-1);
		expect(styles.slice(0, desktopStart)).toContain(
			`height:${height.ctaMedium}px`,
		);
		expect(styles.slice(desktopStart)).toContain(`height:${height.ctaSmall}px`);
	});

	it('applies each size from its breakpoint upwards', () => {
		const styles = stylesFor({
			size: { mobile: 'default', tablet: 'small', desktop: 'xsmall' },
		});
		const tabletStart = styles.indexOf(fromTablet);
		const desktopStart = styles.indexOf(fromDesktop);

		expect(tabletStart).toBeGreaterThan(-1);
		expect(desktopStart).toBeGreaterThan(tabletStart);
		expect(styles.slice(tabletStart, desktopStart)).toContain(
			`height:${height.ctaSmall}px`,
		);
		expect(styles.slice(desktopStart)).toContain(
			`height:${height.ctaXsmall}px`,
		);
	});

	it('applies responsive icon sizes when there is an icon', () => {
		const styles = stylesFor({
			size: { mobile: 'default', desktop: 'small' },
			icon: <svg />,
		});
		// The size styles also have a desktop media query, so use the last one.
		const desktopStart = styles.lastIndexOf(fromDesktop);

		expect(styles.slice(0, desktopStart)).toContain(
			`width:${width.iconMedium}px`,
		);
		expect(styles.slice(desktopStart)).toContain(`width:${width.iconSmall}px`);
	});
});
