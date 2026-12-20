import { artistApi } from '@/api/artistApi';
import { translationApi } from '@/api/translationApi';
import { userApi } from '@/api/userApi';
import { workApi } from '@/api/workApi';
import { useYamatoutaTitle } from '@/components/useYamatoutaTitle';
import { ITranslationDto } from '@/dto/ITranslationDto';
import { EntryUrlMapper } from '@/models/EntryUrlMapper';
import { TranslationSortRule } from '@/models/translations/TranslationSortRule';
import { brandFontFamily, palette } from '@/theme';
import {
	EuiButtonEmpty,
	EuiFieldSearch,
	EuiFlexGroup,
	EuiFlexItem,
	EuiPageTemplate,
	EuiSkeletonText,
	EuiSpacer,
	EuiText,
	EuiTitle,
} from '@elastic/eui';
import { css } from '@emotion/css';
import {
	ArrowRightRegular,
	ArrowShuffleRegular,
	BookRegular,
	CalligraphyPenRegular,
	PersonRegular,
	TranslateRegular,
} from '@fluentui/react-icons';
import { useNavigate } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

const heroClassName = css`
	position: relative;
	padding: 56px 8px 40px;
	text-align: center;
`;

const eyebrowClassName = css`
	font-family: ${brandFontFamily};
	letter-spacing: 0.3em;
	color: ${palette.gold};
	font-size: 14px;
`;

const heroTitleClassName = css`
	font-family: ${brandFontFamily};
	font-weight: 800;
	font-size: clamp(44px, 8vw, 80px);
	line-height: 1.15;
	letter-spacing: 0.24em;
	margin: 12px 0 8px;
	padding-left: 0.24em;
	background: linear-gradient(180deg, #fdfaf3 30%, ${palette.gold});
	-webkit-background-clip: text;
	background-clip: text;
	color: transparent;
`;

const searchClassName = css`
	max-width: 560px;
	margin: 0 auto;
`;

const statGridClassName = css`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
	gap: 12px;
`;

const statCardClassName = css`
	display: flex;
	align-items: center;
	gap: 12px;
	padding: 14px 16px;
	border-radius: 14px;
	border: 1px solid ${palette.hairline};
	background: rgba(148, 163, 184, 0.04);
	color: inherit;
	text-decoration: none;
	transition:
		border-color 150ms ease,
		background-color 150ms ease,
		transform 150ms ease;

	&:hover,
	&:focus-visible {
		border-color: rgba(217, 177, 95, 0.5);
		background: rgba(217, 177, 95, 0.06);
		transform: translateY(-2px);
	}

	& svg {
		flex: none;
		width: 28px;
		height: 28px;
		color: ${palette.gold};
	}
`;

const statValueClassName = css`
	font-family: ${brandFontFamily};
	font-size: 24px;
	font-weight: 800;
	line-height: 1.2;
`;

const cardClassName = css`
	height: 100%;
	padding: 20px 22px;
	border-radius: 16px;
	border: 1px solid ${palette.hairline};
	background: rgba(148, 163, 184, 0.04);
`;

const wordOfTheDayClassName = css`
	display: block;
	color: inherit;
	text-decoration: none;
	padding: 12px 0 4px;

	&:hover .yt-word-yamato {
		color: ${palette.gold};
	}
`;

const yamatoClassName = css`
	font-family: ${brandFontFamily};
	font-weight: 800;
	font-size: clamp(28px, 7vw, 40px);
	letter-spacing: 0.12em;
	overflow-wrap: anywhere;
	transition: color 150ms ease;
`;

const wordListClassName = css`
	list-style: none;
	margin: 0;
	padding: 0;

	& li + li {
		border-top: 1px solid ${palette.hairline};
	}

	& a {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px;
		padding: 10px 4px;
		color: inherit;
		text-decoration: none;
		border-radius: 8px;
	}

	& a:hover {
		background: rgba(148, 163, 184, 0.06);
	}

	& .yt-word-yamato {
		font-family: ${brandFontFamily};
		font-weight: 700;
		letter-spacing: 0.06em;
	}
`;

// A word that changes once a day, the same for everyone on that day.
const dailyIndex = (count: number): number => {
	const today = new Date().toISOString().slice(0, 10);
	let hash = 0;
	for (const char of today) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
	return hash % count;
};

const getTranslationAt = async (
	offset: number,
): Promise<ITranslationDto | undefined> => {
	const result = await translationApi.list({
		pagination: { offset, limit: 1, getTotalCount: false },
		sort: TranslationSortRule.CreatedAsc,
	});
	return result.items[0];
};

const countOnly = { offset: 0, limit: 1, getTotalCount: true };

interface Stats {
	translations: number;
	artists: number;
	works: number;
	users: number;
}

const HomeIndex = (): React.ReactElement => {
	const { t, ready } = useTranslation();

	const navigate = useNavigate();

	useYamatoutaTitle(undefined, ready);

	const [query, setQuery] = React.useState('');
	const [stats, setStats] = React.useState<Stats>();
	const [word, setWord] = React.useState<ITranslationDto>();
	const [newestWords, setNewestWords] = React.useState<ITranslationDto[]>();

	React.useEffect(() => {
		Promise.all([
			translationApi.list({ pagination: countOnly }),
			artistApi.list({ pagination: countOnly }),
			workApi.list({ pagination: countOnly }),
			userApi.list({ pagination: countOnly }),
		]).then(async ([translations, artists, works, users]) => {
			setStats({
				translations: translations.totalCount,
				artists: artists.totalCount,
				works: works.totalCount,
				users: users.totalCount,
			});

			if (translations.totalCount > 0)
				setWord(
					await getTranslationAt(dailyIndex(translations.totalCount)),
				);
		});

		translationApi
			.list({
				pagination: { offset: 0, limit: 8, getTotalCount: false },
				sort: TranslationSortRule.CreatedDesc,
			})
			.then((result) => setNewestWords(result.items));
	}, []);

	const showAnotherWord = async (): Promise<void> => {
		if (!stats || stats.translations === 0) return;
		setWord(
			await getTranslationAt(
				Math.floor(Math.random() * stats.translations),
			),
		);
	};

	const go =
		(href: string) =>
		(e: React.MouseEvent): void => {
			e.preventDefault();
			navigate({ href });
		};

	const statItems = [
		{
			href: '/translations',
			icon: <TranslateRegular />,
			label: t('shared.words'),
			value: stats?.translations,
		},
		{
			href: '/artists',
			icon: <CalligraphyPenRegular />,
			label: t('shared.artists'),
			value: stats?.artists,
		},
		{
			href: '/works',
			icon: <BookRegular />,
			label: t('shared.works'),
			value: stats?.works,
		},
		{
			href: '/users',
			icon: <PersonRegular />,
			label: t('shared.users'),
			value: stats?.users,
		},
	];

	return (
		<EuiPageTemplate.Section restrictWidth>
			<section className={heroClassName}>
				<div className={eyebrowClassName}>{t('home.eyebrow')}</div>
				<h1 className={heroTitleClassName}>やまとうた</h1>
				<EuiText color="subdued" size="m">
					<p>{t('home.lead')}</p>
				</EuiText>

				<EuiSpacer size="l" />

				<form
					className={searchClassName}
					onSubmit={(e): void => {
						e.preventDefault();
						const trimmed = query.trim();
						navigate({
							href: trimmed
								? `/translations?query=${encodeURIComponent(trimmed)}`
								: '/translations',
						});
					}}
				>
					<EuiFieldSearch
						fullWidth
						isClearable
						placeholder={t('translations.search')}
						value={query}
						onChange={(e): void => setQuery(e.target.value)}
						aria-label={t('translations.search')}
						append={
							<EuiButtonEmpty type="submit">
								{t('home.search')}
							</EuiButtonEmpty>
						}
					/>
				</form>
			</section>

			<div className={statGridClassName}>
				{statItems.map((item) => (
					<a
						key={item.href}
						href={item.href}
						onClick={go(item.href)}
						className={statCardClassName}
					>
						{item.icon}
						<div>
							<div className={statValueClassName}>
								{item.value === undefined
									? '—'
									: item.value.toLocaleString()}
							</div>
							<EuiText size="s" color="subdued">
								{item.label}
							</EuiText>
						</div>
					</a>
				))}
			</div>

			<EuiSpacer size="l" />

			<EuiFlexGroup gutterSize="l" responsive>
				<EuiFlexItem>
					<div className={cardClassName}>
						<EuiFlexGroup
							justifyContent="spaceBetween"
							alignItems="center"
							responsive={false}
						>
							<EuiFlexItem grow={false}>
								<EuiTitle size="xs">
									<h2>{t('home.todaysWord')}</h2>
								</EuiTitle>
							</EuiFlexItem>
							<EuiFlexItem grow={false}>
								<EuiButtonEmpty
									iconType={ArrowShuffleRegular}
									onClick={showAnotherWord}
									isDisabled={!stats}
								>
									{t('home.anotherWord')}
								</EuiButtonEmpty>
							</EuiFlexItem>
						</EuiFlexGroup>

						<EuiSkeletonText lines={3} isLoading={!word}>
							{word && (
								<a
									href={EntryUrlMapper.details(word)}
									onClick={go(EntryUrlMapper.details(word))}
									className={wordOfTheDayClassName}
								>
									<div
										className={`${yamatoClassName} yt-word-yamato`}
									>
										{word.yamatokotoba}
									</div>
									<EuiText color="subdued">
										<p>
											{word.headword}
											{word.reading &&
												word.reading !==
													word.headword &&
												`【${word.reading}】`}
											{' · '}
											{t(
												`wordCategoryNames.${word.category}`,
											)}
										</p>
									</EuiText>
								</a>
							)}
						</EuiSkeletonText>
					</div>
				</EuiFlexItem>

				<EuiFlexItem>
					<div className={cardClassName}>
						<EuiFlexGroup
							justifyContent="spaceBetween"
							alignItems="center"
							responsive={false}
						>
							<EuiFlexItem grow={false}>
								<EuiTitle size="xs">
									<h2>{t('home.newestWords')}</h2>
								</EuiTitle>
							</EuiFlexItem>
							<EuiFlexItem grow={false}>
								<EuiButtonEmpty
									iconType={ArrowRightRegular}
									iconSide="right"
									href="/translations?sort=CreatedDesc"
									onClick={go(
										'/translations?sort=CreatedDesc',
									)}
								>
									{t('home.seeMore')}
								</EuiButtonEmpty>
							</EuiFlexItem>
						</EuiFlexGroup>

						<EuiSpacer size="s" />

						<EuiSkeletonText lines={8} isLoading={!newestWords}>
							<ul className={wordListClassName}>
								{newestWords?.map((translation) => (
									<li key={translation.id}>
										<a
											href={EntryUrlMapper.details(
												translation,
											)}
											onClick={go(
												EntryUrlMapper.details(
													translation,
												),
											)}
										>
											<span>{translation.headword}</span>
											<span className="yt-word-yamato">
												{translation.yamatokotoba}
											</span>
										</a>
									</li>
								))}
							</ul>
						</EuiSkeletonText>
					</div>
				</EuiFlexItem>
			</EuiFlexGroup>

			<EuiSpacer size="xl" />
		</EuiPageTemplate.Section>
	);
};

export default HomeIndex;
