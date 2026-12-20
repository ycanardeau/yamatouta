import { Avatar } from '@/components/Avatar';
import { useYamatoutaTitle } from '@/components/useYamatoutaTitle';
import { UserPage } from '@/components/users/UserPage';
import { useUserDetails } from '@/components/users/useUserDetails';
import { UserDetailsDto } from '@/dto/UserDetailsDto';
import { EntryUrlMapper } from '@/models/EntryUrlMapper';
import { UserDetailsStore } from '@/stores/users/UserDetailsStore';
import {
	EuiFlexGroup,
	EuiFlexItem,
	EuiIcon,
	EuiPageHeaderProps,
} from '@elastic/eui';
import { InfoRegular, TranslateRegular } from '@fluentui/react-icons';
import { Outlet, useLocation, useNavigate } from '@tanstack/react-router';
import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';

const UserDetailsStoreContext = React.createContext<
	UserDetailsStore | undefined
>(undefined);

export const useUserDetailsStore = (): UserDetailsStore => {
	const store = React.useContext(UserDetailsStoreContext);

	if (store === undefined)
		throw new Error('UserDetailsStore is not provided');

	return store;
};

interface LayoutProps {
	store: UserDetailsStore;
}

const Layout = observer(({ store }: LayoutProps): React.ReactElement => {
	const { t, ready } = useTranslation();

	const user = store.user;

	const navigate = useNavigate();
	const { pathname } = useLocation();

	const tab = pathname.split('/')[3];

	useYamatoutaTitle(`${t('shared.user')} "${user.name}"`, ready);

	const tabs: EuiPageHeaderProps['tabs'] = [
		{
			href: EntryUrlMapper.details(user),
			icon: InfoRegular,
			isSelected: tab === undefined,
			label: t('shared.basicInfo'),
		},
		{
			href: EntryUrlMapper.translations(user),
			icon: TranslateRegular,
			isSelected: tab === 'translations',
			label: t('shared.words'),
		},
	].map(({ href, icon, isSelected, label }) => ({
		href,
		onClick: (e: React.MouseEvent<HTMLAnchorElement>): void => {
			e.preventDefault();
			navigate({ href });
		},
		prepend: <EuiIcon type={icon} />,
		isSelected,
		label,
	}));

	return (
		<UserPage
			user={user}
			pageHeaderProps={{
				pageTitle: (
					<EuiFlexGroup
						alignItems="center"
						gutterSize="m"
						responsive={false}
					>
						<EuiFlexItem grow={false}>
							<Avatar
								size="xl"
								name={user.name}
								imageUrl={user.avatarUrl}
							/>
						</EuiFlexItem>
						<EuiFlexItem>{user.name}</EuiFlexItem>
					</EuiFlexGroup>
				),
				tabs,
			}}
		>
			<UserDetailsStoreContext.Provider value={store}>
				<Outlet />
			</UserDetailsStoreContext.Provider>
		</UserPage>
	);
});

const UserDetails = (): React.ReactElement | null => {
	const [store] = useUserDetails(
		React.useCallback(
			(user) => new UserDetailsStore(UserDetailsDto.create(user)),
			[],
		),
	);

	return store ? <Layout store={store} /> : null;
};

export default UserDetails;
