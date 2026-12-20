import { EuiThemeModifications } from '@elastic/eui';
import { Global, css } from '@emotion/react';
import React from 'react';

export const fontFamily =
	"Inter, 'Noto Sans JP', system-ui, -apple-system, 'Hiragino Sans', sans-serif";

export const brandFontFamily =
	"'Shippori Mincho B1', 'Hiragino Mincho ProN', 'Yu Mincho', serif";

export const palette = {
	night: '#070b14',
	panel: 'rgba(14, 21, 36, 0.78)',
	hairline: 'rgba(148, 163, 184, 0.14)',
	vermilion: '#e2541b',
	gold: '#d9b15f',
	indigo: '#4c6fff',
};

export const themeModifications: EuiThemeModifications = {
	font: {
		family: fontFamily,
	},
};

// 青海波 (seigaiha): overlapping rows of concentric waves.
const seigaiha = ((): string => {
	const wave = (x: number, y: number): string =>
		`<g transform='translate(${x} ${y})'><circle r='24' fill='${palette.night}'/><circle r='24'/><circle r='18'/><circle r='12'/><circle r='6'/></g>`;
	const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'><g fill='none' stroke='#94a3b8' stroke-opacity='0.13' stroke-width='1'>${[
		wave(0, 0),
		wave(48, 0),
		wave(24, 24),
		wave(0, 48),
		wave(48, 48),
	].join('')}</g></svg>`;
	return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
})();

const globalStyles = css`
	html {
		background-color: ${palette.night};
	}

	body {
		min-height: 100vh;
		-webkit-font-smoothing: antialiased;
	}

	/* Waves rising from the bottom of the screen. */
	body::before {
		content: '';
		position: fixed;
		inset: 0;
		z-index: -2;
		pointer-events: none;
		background-image: ${seigaiha};
		background-size: 48px 48px;
		mask-image: linear-gradient(to top, #000 0%, transparent 55%);
		-webkit-mask-image: linear-gradient(to top, #000 0%, transparent 55%);
	}

	/* Night-sky glows. */
	body::after {
		content: '';
		position: fixed;
		inset: 0;
		z-index: -1;
		pointer-events: none;
		background:
			radial-gradient(
				ellipse 55% 45% at 0% 0%,
				rgba(76, 111, 255, 0.2),
				transparent 70%
			),
			radial-gradient(
				ellipse 45% 35% at 100% 0%,
				rgba(226, 84, 27, 0.13),
				transparent 70%
			),
			radial-gradient(
				ellipse 60% 40% at 50% 100%,
				rgba(217, 177, 95, 0.07),
				transparent 70%
			);
	}

	.euiPageTemplate.euiPageTemplate {
		background: transparent;
	}

	/* The content panel floats above the waves like frosted glass. */
	.yt-main.yt-main {
		background: ${palette.panel};
		backdrop-filter: blur(14px) saturate(140%);
		-webkit-backdrop-filter: blur(14px) saturate(140%);
		border: 1px solid ${palette.hairline};
		border-radius: 18px;
		margin: 20px 20px 20px 0;
		box-shadow:
			0 24px 60px -24px rgba(0, 0, 0, 0.7),
			inset 0 1px 0 rgba(255, 255, 255, 0.04);
		overflow: hidden;
	}

	@media (max-width: 767px) {
		.yt-main.yt-main {
			margin: 0 8px 8px;
			border-radius: 14px;
		}
	}

	.yt-main h1.euiTitle {
		font-family: ${brandFontFamily};
		font-weight: 800;
		letter-spacing: 0.06em;
	}

	.yt-poem.yt-poem {
		font-family: ${brandFontFamily};
		font-weight: 600;
		font-size: 15px;
		line-height: 1.9;
		letter-spacing: 0.04em;
	}

	/* Quieter links in tables: the dotted underline only on hover. */
	.yt-main .euiTableRowCell .euiLink {
		text-decoration: none;
	}

	.yt-main .euiTableRowCell .euiLink:hover,
	.yt-main .euiTableRowCell .euiLink:focus-visible {
		text-decoration: underline dotted;
		text-underline-offset: 4px;
	}

	.yt-main .euiTableRow:hover {
		background-color: rgba(148, 163, 184, 0.05);
	}

	/* Tabs of the details pages. */
	.yt-main .euiTab {
		border-radius: 8px 8px 0 0;
	}

	.yt-main .euiTab.euiTab-isSelected .euiTab__content {
		color: ${palette.gold};
	}

	.yt-sidebar.yt-sidebar {
		background: transparent;
	}

	.yt-sidebar .euiSideNavItemButton {
		border-radius: 8px;
		transition:
			background-color 120ms ease,
			color 120ms ease;
	}

	.yt-sidebar .euiSideNavItemButton:hover {
		background-color: rgba(148, 163, 184, 0.08);
	}

	.yt-sidebar
		.euiSideNavItemButton-isSelected.euiSideNavItemButton-isSelected {
		background: linear-gradient(
			90deg,
			rgba(76, 111, 255, 0.22),
			rgba(76, 111, 255, 0.04)
		);
		box-shadow: inset 2px 0 0 ${palette.indigo};
	}

	.yt-sidebar .euiSideNavItemButton-isSelected .euiSideNavItemButton__label {
		text-decoration: none;
	}

	.yt-sidebar .euiSideNav__heading {
		font-family: ${brandFontFamily};
		letter-spacing: 0.12em;
	}
`;

export const GlobalStyles = (): React.ReactElement => (
	<Global styles={globalStyles} />
);
