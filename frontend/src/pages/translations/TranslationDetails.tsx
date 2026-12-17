import { TranslationPage } from '@/components/translations/TranslationPage';
import { useTranslationDetails } from '@/components/translations/useTranslationDetails';
import { useAuth } from '@/components/useAuth';
import { useYamatoutaTitle } from '@/components/useYamatoutaTitle';
import { ITranslationDto } from '@/dto/ITranslationDto';
import { TranslationDetailsDto } from '@/dto/TranslationDetailsDto';
import { EntryUrlMapper } from '@/models/EntryUrlMapper';
import { Permission } from '@/models/Permission';
import { TranslationDetailsStore } from '@/stores/translations/TranslationDetailsStore';
import { EuiButton, EuiIcon } from '@elastic/eui';
import {
	EditRegular,
	HistoryRegular,
	InfoRegular,
} from '@fluentui/react-icons';
import { Outlet, useLocation, useNavigate } from '@tanstack/react-router';
import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';

const TranslationDetailsStoreContext = React.createContext<
	TranslationDetailsStore | undefined
>(undefined);

export const useTranslationDetailsStore = (): TranslationDetailsStore => {
	const store = React.useContext(TranslationDetailsStoreContext);

	if (store === undefined)
		throw new Error('TranslationDetailsStore is not provided');

	return store;
};

interface LayoutProps {
	store: TranslationDetailsStore;
}

const Layout = observer(({ store }: LayoutProps): React.ReactElement => {
	const { t, ready } = useTranslation();

	const translation = store.translation;

	// TODO: const auth = useAuth();

	// TODO: const translationEditDialog = useDialog();

	const navigate = useNavigate();
	const { pathname } = useLocation();

	const tab = pathname.split('/')[3];

	const auth = useAuth();

	const translationText = `${translation.headword} ↔ ${translation.yamatokotoba}`;

	const title = `${t('shared.word')} "${translationText}"`;

	useYamatoutaTitle(title, ready);

	return (
		<TranslationPage
			translation={translation}
			pageHeaderProps={{
				pageTitle: translationText,
				rightSideItems: [
					<EuiButton
						size="s"
						href={EntryUrlMapper.edit(translation)}
						onClick={(
							e: React.MouseEvent<HTMLAnchorElement>,
						): void => {
							e.preventDefault();
							navigate({
								href: EntryUrlMapper.edit(translation),
							});
						}}
						iconType={EditRegular}
						isDisabled={
							!auth.permissionContext.hasPermission(
								Permission.UpdateTranslations,
							)
						}
					>
						{t('shared.doEdit')}
					</EuiButton>,
					<EuiButton
						size="s"
						href={EntryUrlMapper.revisions(translation)}
						onClick={(
							e: React.MouseEvent<HTMLAnchorElement>,
						): void => {
							e.preventDefault();
							navigate({
								href: EntryUrlMapper.revisions(translation),
							});
						}}
						iconType={HistoryRegular}
						isDisabled={
							!auth.permissionContext.hasPermission(
								Permission.ViewRevisions,
							)
						}
					>
						{t('shared.viewHistory')}
					</EuiButton>,
				],
				tabs: [
					{
						href: EntryUrlMapper.details(translation),
						onClick: (
							e: React.MouseEvent<HTMLAnchorElement>,
						): void => {
							e.preventDefault();
							navigate({
								href: EntryUrlMapper.details(translation),
							});
						},
						prepend: <EuiIcon type={InfoRegular} />,
						isSelected: tab === undefined,
						label: t('shared.basicInfo'),
					},
				],
			}}
		>
			<TranslationDetailsStoreContext.Provider value={store}>
				<Outlet />
			</TranslationDetailsStoreContext.Provider>
		</TranslationPage>
	);
});

const TranslationDetails = (): React.ReactElement | null => {
	const [store] = useTranslationDetails(
		React.useCallback(
			(translation) =>
				new TranslationDetailsStore(
					TranslationDetailsDto.create(
						translation as Required<ITranslationDto>,
					),
				),
			[],
		),
	);

	return store ? <Layout store={store} /> : null;
};

export default TranslationDetails;
