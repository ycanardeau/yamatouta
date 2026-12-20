import config from '@/config';
import logoDiscord from '@/images/Discord-Logo-White.svg';
import logoTwitter from '@/images/Twitter-Logo-White.svg';
import { brandFontFamily, palette } from '@/theme';
import {
	EuiButtonIcon,
	EuiFieldSearch,
	EuiHeader,
	EuiHeaderSection,
	EuiHeaderSectionItem,
	EuiHideFor,
	EuiToolTip,
} from '@elastic/eui';
import { css } from '@emotion/css';
import { useLocation, useNavigate } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

const headerClassName = css`
	&& {
		background: rgba(7, 11, 20, 0.72);
		backdrop-filter: blur(16px) saturate(160%);
		-webkit-backdrop-filter: blur(16px) saturate(160%);
		border-bottom: none;
		box-shadow: none;
		padding-inline: 20px;
	}

	&&::after {
		content: '';
		position: absolute;
		inset: auto 0 0 0;
		height: 1px;
		background: linear-gradient(
			90deg,
			transparent,
			${palette.vermilion} 20%,
			${palette.gold} 50%,
			${palette.indigo} 80%,
			transparent
		);
		opacity: 0.55;
	}

	/* Brand logos have no fill of their own. */
	&& .euiButtonIcon__icon {
		fill: currentColor;
		opacity: 0.8;
		transition: opacity 120ms ease;
	}

	&& .euiButtonIcon:hover .euiButtonIcon__icon {
		opacity: 1;
	}
`;

const brandClassName = css`
	display: inline-flex;
	flex-shrink: 0;
	white-space: nowrap;
	margin-right: 32px;
	align-items: center;
	gap: 12px;
	color: inherit;
	text-decoration: none;

	&:focus-visible {
		outline: 2px solid ${palette.gold};
		outline-offset: 4px;
		border-radius: 6px;
	}
`;

const wordmarkClassName = css`
	font-family: ${brandFontFamily};
	font-weight: 800;
	font-size: 21px;
	letter-spacing: 0.18em;
	background: linear-gradient(90deg, #fdfaf3, ${palette.gold});
	-webkit-background-clip: text;
	background-clip: text;
	color: transparent;
`;

interface CommunityLink {
	name: string;
	href: string;
	iconType: string;
}

const communityLinks: CommunityLink[] = [
	{
		name: 'GitHub',
		href: 'https://github.com/ycanardeau/yamatouta',
		iconType: 'logoGithub',
	},
	{
		name: 'Twitter',
		href: 'https://twitter.com/inishienomanabi',
		iconType: logoTwitter,
	},
	...(config.discordInvitationLink
		? [
				{
					name: 'Discord',
					href: config.discordInvitationLink,
					iconType: logoDiscord,
				},
			]
		: []),
];

const searchClassName = css`
	width: min(400px, 36vw);

	&& .euiFormControlLayout,
	&& .euiFieldSearch {
		border-radius: 999px;
	}

	&& .euiFieldSearch {
		background-color: rgba(148, 163, 184, 0.08);
	}
`;

// Searches the words from anywhere; the home page has its own, larger box.
const HeaderSearch = (): React.ReactElement | null => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const { pathname } = useLocation();
	const [query, setQuery] = React.useState('');

	if (pathname === '/') return null;

	return (
		<form
			className={searchClassName}
			onSubmit={(e): void => {
				e.preventDefault();
				const trimmed = query.trim();
				if (!trimmed) return;
				setQuery('');
				navigate({
					href: `/translations?query=${encodeURIComponent(trimmed)}`,
				});
			}}
		>
			<EuiFieldSearch
				fullWidth
				placeholder={t('translations.search')}
				aria-label={t('translations.search')}
				value={query}
				onChange={(e): void => setQuery(e.target.value)}
			/>
		</form>
	);
};

const Header = (): React.ReactElement => {
	const navigate = useNavigate();

	return (
		<EuiHeader position="fixed" className={headerClassName}>
			<EuiHeaderSection grow={false}>
				<EuiHeaderSectionItem>
					<a
						href="/"
						className={brandClassName}
						onClick={(e): void => {
							e.preventDefault();
							navigate({ href: '/' });
						}}
					>
						<span className={wordmarkClassName}>やまとうた</span>
					</a>
				</EuiHeaderSectionItem>
			</EuiHeaderSection>

			<EuiHideFor sizes={['xs', 's']}>
				<EuiHeaderSection grow>
					<EuiHeaderSectionItem>
						<HeaderSearch />
					</EuiHeaderSectionItem>
				</EuiHeaderSection>
			</EuiHideFor>

			<EuiHeaderSection side="right">
				{communityLinks.map((link) => (
					<EuiHeaderSectionItem key={link.name}>
						<EuiToolTip content={link.name} position="bottom">
							<EuiButtonIcon
								iconType={link.iconType}
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								color="text"
								display="empty"
								size="s"
								aria-label={link.name}
							/>
						</EuiToolTip>
					</EuiHeaderSectionItem>
				))}
			</EuiHeaderSection>
		</EuiHeader>
	);
};

export default Header;
