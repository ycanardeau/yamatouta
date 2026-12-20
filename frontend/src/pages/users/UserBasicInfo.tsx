import { translationApi } from '@/api/translationApi';
import { ITranslationDto } from '@/dto/ITranslationDto';
import { EntryUrlMapper } from '@/models/EntryUrlMapper';
import { TranslationSortRule } from '@/models/translations/TranslationSortRule';
import { WordCategory } from '@/models/translations/WordCategory';
import { UserDetailsStore } from '@/stores/users/UserDetailsStore';
import { brandFontFamily, palette } from '@/theme';
import {
	EuiButtonEmpty,
	EuiFlexGroup,
	EuiFlexItem,
	EuiSkeletonText,
	EuiSpacer,
	EuiText,
	EuiTitle,
} from '@elastic/eui';
import { css } from '@emotion/css';
import {
	ArrowRightRegular,
	CalendarRegular,
	TranslateRegular,
} from '@fluentui/react-icons';
import { useNavigate } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

const statGridClassName = css`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
	gap: 12px;
`;

const statClassName = css`
	display: flex;
	align-items: center;
	gap: 14px;
	padding: 16px 18px;
	border-radius: 14px;
	border: 1px solid ${palette.hairline};
	background: rgba(148, 163, 184, 0.04);

	& svg {
		flex: none;
		width: 28px;
		height: 28px;
		color: ${palette.gold};
	}
`;

const statValueClassName = css`
	font-family: ${brandFontFamily};
	font-size: 22px;
	font-weight: 800;
	line-height: 1.3;
`;

const cardClassName = css`
	height: 100%;
	padding: 20px 22px;
	border-radius: 16px;
	border: 1px solid ${palette.hairline};
	background: rgba(148, 163, 184, 0.04);
`;

const barListClassName = css`
	list-style: none;
	margin: 0;
	padding: 0;
	display: grid;
	gap: 10px;

	& li {
		display: grid;
		grid-template-columns: 8em 1fr 4em;
		align-items: center;
		gap: 12px;
	}

	& .yt-bar {
		height: 8px;
		border-radius: 999px;
		background: rgba(148, 163, 184, 0.1);
		overflow: hidden;
	}

	& .yt-bar > span {
		display: block;
		height: 100%;
		border-radius: inherit;
		background: linear-gradient(90deg, ${palette.indigo}, ${palette.gold});
	}

	& .yt-count {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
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

interface CategoryCount {
	category: WordCategory;
	count: number;
}

interface UserBasicInfoProps {
	userDetailsStore: UserDetailsStore;
}

const UserBasicInfo = ({
	userDetailsStore,
}: UserBasicInfoProps): React.ReactElement => {
	const { t, i18n } = useTranslation();

	const navigate = useNavigate();

	const user = userDetailsStore.user;

	const [wordCount, setWordCount] = React.useState<number>();
	const [categoryCounts, setCategoryCounts] =
		React.useState<CategoryCount[]>();
	const [recentWords, setRecentWords] = React.useState<ITranslationDto[]>();

	React.useEffect(() => {
		let cancelled = false;

		translationApi
			.list({
				pagination: { offset: 0, limit: 8, getTotalCount: true },
				sort: TranslationSortRule.CreatedDesc,
				actorId: user.id,
			})
			.then((result) => {
				if (cancelled) return;
				setWordCount(result.totalCount);
				setRecentWords(result.items);
			});

		Promise.all(
			Object.values(WordCategory).map(async (category) => ({
				category,
				count: (
					await translationApi.list({
						pagination: {
							offset: 0,
							limit: 1,
							getTotalCount: true,
						},
						category,
						actorId: user.id,
					})
				).totalCount,
			})),
		).then((counts) => {
			if (cancelled) return;
			setCategoryCounts(
				counts
					.filter(({ count }) => count > 0)
					.sort((a, b) => b.count - a.count),
			);
		});

		return (): void => {
			cancelled = true;
		};
	}, [user.id]);

	const go =
		(href: string) =>
		(e: React.MouseEvent): void => {
			e.preventDefault();
			navigate({ href });
		};

	const wordsHref = EntryUrlMapper.translations(user);
	const newestWordsHref = `${wordsHref}?sort=${TranslationSortRule.CreatedDesc}`;

	const maxCount = Math.max(1, ...(categoryCounts ?? []).map((c) => c.count));

	return (
		<>
			<div className={statGridClassName}>
				<div className={statClassName}>
					<TranslateRegular />
					<div>
						<div className={statValueClassName}>
							{wordCount === undefined
								? '—'
								: wordCount.toLocaleString()}
						</div>
						<EuiText size="s" color="subdued">
							{t('users.wordCount')}
						</EuiText>
					</div>
				</div>

				{user.createdAt && (
					<div className={statClassName}>
						<CalendarRegular />
						<div>
							<div className={statValueClassName}>
								{new Date(user.createdAt).toLocaleDateString(
									i18n.language,
									{
										year: 'numeric',
										month: 'long',
										day: 'numeric',
									},
								)}
							</div>
							<EuiText size="s" color="subdued">
								{t('users.joinedAt')}
							</EuiText>
						</div>
					</div>
				)}
			</div>

			<EuiSpacer size="l" />

			{wordCount === 0 ? (
				<EuiText color="subdued">
					<p>{t('users.noWords')}</p>
				</EuiText>
			) : (
				<EuiFlexGroup gutterSize="l" responsive>
					<EuiFlexItem>
						<div className={cardClassName}>
							<EuiTitle size="xs">
								<h2>{t('users.byCategory')}</h2>
							</EuiTitle>

							<EuiSpacer size="m" />

							<EuiSkeletonText
								lines={5}
								isLoading={!categoryCounts}
							>
								<ul className={barListClassName}>
									{categoryCounts?.map(
										({ category, count }) => (
											<li key={category}>
												<EuiText size="s">
													{t(
														`wordCategoryNames.${category}`,
													)}
												</EuiText>
												<div className="yt-bar">
													<span
														style={{
															width: `${(count / maxCount) * 100}%`,
														}}
													/>
												</div>
												<EuiText
													size="s"
													color="subdued"
													className="yt-count"
												>
													{count.toLocaleString()}
												</EuiText>
											</li>
										),
									)}
								</ul>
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
								<EuiFlexItem>
									<EuiTitle size="xs">
										<h2>{t('users.recentWords')}</h2>
									</EuiTitle>
								</EuiFlexItem>
								<EuiFlexItem grow={false}>
									<EuiButtonEmpty
										iconType={ArrowRightRegular}
										iconSide="right"
										href={newestWordsHref}
										onClick={go(newestWordsHref)}
									>
										{t('home.seeMore')}
									</EuiButtonEmpty>
								</EuiFlexItem>
							</EuiFlexGroup>

							<EuiSpacer size="s" />

							<EuiSkeletonText lines={8} isLoading={!recentWords}>
								<ul className={wordListClassName}>
									{recentWords?.map((translation) => (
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
												<span>
													{translation.headword}
												</span>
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
			)}
		</>
	);
};

export default UserBasicInfo;
