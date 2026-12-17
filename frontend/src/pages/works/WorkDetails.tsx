import { useAuth } from '@/components/useAuth';
import { useYamatoutaTitle } from '@/components/useYamatoutaTitle';
import { WorkPage } from '@/components/works/WorkPage';
import { useWorkDetails } from '@/components/works/useWorkDetails';
import { IWorkDto } from '@/dto/IWorkDto';
import { WorkDetailsDto } from '@/dto/WorkDetailsDto';
import { EntryUrlMapper } from '@/models/EntryUrlMapper';
import { Permission } from '@/models/Permission';
import { WorkDetailsStore } from '@/stores/works/WorkDetailsStore';
import { EuiButton, EuiIcon } from '@elastic/eui';
import {
	EditRegular,
	HistoryRegular,
	InfoRegular,
	MusicNote2Regular,
} from '@fluentui/react-icons';
import { Outlet, useLocation, useNavigate } from '@tanstack/react-router';
import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';

const WorkDetailsStoreContext = React.createContext<
	WorkDetailsStore | undefined
>(undefined);

export const useWorkDetailsStore = (): WorkDetailsStore => {
	const store = React.useContext(WorkDetailsStoreContext);

	if (store === undefined)
		throw new Error('WorkDetailsStore is not provided');

	return store;
};

interface LayoutProps {
	store: WorkDetailsStore;
}

const Layout = observer(({ store }: LayoutProps): React.ReactElement => {
	const { t, ready } = useTranslation();

	const work = store.work;

	const navigate = useNavigate();
	const { pathname } = useLocation();

	const tab = pathname.split('/')[3];

	const auth = useAuth();

	const workName = work.name;

	const title = `${t('shared.work')} "${workName}"`;

	useYamatoutaTitle(title, ready);

	return (
		<WorkPage
			work={work}
			pageHeaderProps={{
				pageTitle: workName,
				rightSideItems: [
					<EuiButton
						size="s"
						href={EntryUrlMapper.edit(work)}
						onClick={(
							e: React.MouseEvent<HTMLAnchorElement>,
						): void => {
							e.preventDefault();
							navigate({ href: EntryUrlMapper.edit(work) });
						}}
						iconType={EditRegular}
						isDisabled={
							!auth.permissionContext.hasPermission(
								Permission.UpdateWorks,
							)
						}
					>
						{t('shared.doEdit')}
					</EuiButton>,
					<EuiButton
						size="s"
						href={EntryUrlMapper.revisions(work)}
						onClick={(
							e: React.MouseEvent<HTMLAnchorElement>,
						): void => {
							e.preventDefault();
							navigate({ href: EntryUrlMapper.revisions(work) });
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
						href: EntryUrlMapper.details(work),
						onClick: (
							e: React.MouseEvent<HTMLAnchorElement>,
						): void => {
							e.preventDefault();
							navigate({ href: EntryUrlMapper.details(work) });
						},
						prepend: <EuiIcon type={InfoRegular} />,
						isSelected: tab === undefined,
						label: t('shared.basicInfo'),
					},
					{
						href: `/works/${work.id}/quotes`,
						onClick: (
							e: React.MouseEvent<HTMLAnchorElement>,
						): void => {
							e.preventDefault();
							navigate({ href: `/works/${work.id}/quotes` });
						},
						prepend: <EuiIcon type={MusicNote2Regular} />,
						isSelected: tab === 'quotes',
						label: t('shared.quotes'),
					},
				],
			}}
		>
			<WorkDetailsStoreContext.Provider value={store}>
				<Outlet />
			</WorkDetailsStoreContext.Provider>
		</WorkPage>
	);
});

const WorkDetails = (): React.ReactElement | null => {
	const [store] = useWorkDetails(
		React.useCallback(
			(work) =>
				new WorkDetailsStore(
					WorkDetailsDto.create(work as Required<IWorkDto>),
				),
			[],
		),
	);

	return store ? <Layout store={store} /> : null;
};

export default WorkDetails;
