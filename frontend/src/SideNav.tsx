import { authApi } from '@/api/authApi';
import { LoginDialog } from '@/components/auth/LoginDialog';
import { RegisterDialog } from '@/components/auth/RegisterDialog';
import { useAuth } from '@/components/useAuth';
import { useDialog } from '@/components/useDialog';
import config, { isReadOnly } from '@/config';
import { EntryUrlMapper } from '@/models/EntryUrlMapper';
import { UserGroup } from '@/models/users/UserGroup';
import {
	EuiIcon,
	EuiSideNav,
	EuiSideNavItemType,
	htmlIdGenerator,
} from '@elastic/eui';
import {
	BookRegular,
	CalligraphyPenRegular,
	ContentSettingsRegular,
	HomeRegular,
	MusicNote2Regular,
	NumberSymbolRegular,
	PersonAddRegular,
	PersonArrowLeftRegular,
	PersonRegular,
	SettingsRegular,
	SignOutRegular,
	TranslateRegular,
} from '@fluentui/react-icons';
import { useLocation, useNavigate } from '@tanstack/react-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

const SideNav = (): React.ReactElement => {
	const { t } = useTranslation();

	const [isSideNavOpenOnMobile, setIsSideNavOpenOnMobile] =
		React.useState(false);

	const toggleOpenOnMobile = (): void =>
		setIsSideNavOpenOnMobile(!isSideNavOpenOnMobile);

	const navigate = useNavigate();
	const { pathname } = useLocation();

	const tab = pathname.split('/')[1];

	const auth = useAuth();

	const loginDialog = useDialog();
	const registerDialog = useDialog();

	const sideNav = React.useMemo(
		(): EuiSideNavItemType<any>[] => [
			{
				name: t('shared.content'),
				id: htmlIdGenerator()(),
				items: (
					[
						{
							icon: <EuiIcon type={HomeRegular} />,
							name: t('shared.home'),
							id: htmlIdGenerator()(),
							href: '/',
							onClick: (e): void => {
								e.preventDefault();
								navigate({ href: '/' });
							},
							isSelected: tab === '',
						},
						{
							icon: <EuiIcon type={TranslateRegular} />,
							name: t('shared.words'),
							id: htmlIdGenerator()(),
							href: '/translations',
							onClick: (e): void => {
								e.preventDefault();
								navigate({ href: '/translations' });
							},
							isSelected: tab === 'translations',
						},
						{
							icon: <EuiIcon type={MusicNote2Regular} />,
							name: t('shared.quotes'),
							id: htmlIdGenerator()(),
							href: '/quotes',
							onClick: (e): void => {
								e.preventDefault();
								navigate({ href: '/quotes' });
							},
							isSelected: tab === 'quotes',
						},
						{
							icon: <EuiIcon type={NumberSymbolRegular} />,
							name: t('shared.hashtags'),
							id: htmlIdGenerator()(),
							href: '/hashtags',
							onClick: (e): void => {
								e.preventDefault();
								navigate({ href: '/hashtags' });
							},
							isSelected: tab === 'hashtags',
						},
						{
							icon: <EuiIcon type={CalligraphyPenRegular} />,
							name: t('shared.artists'),
							id: htmlIdGenerator()(),
							href: '/artists',
							onClick: (e): void => {
								e.preventDefault();
								navigate({ href: '/artists' });
							},
							isSelected: tab === 'artists',
						},
						{
							icon: <EuiIcon type={BookRegular} />,
							name: t('shared.works'),
							id: htmlIdGenerator()(),
							href: '/works',
							onClick: (e): void => {
								e.preventDefault();
								navigate({ href: '/works' });
							},
							isSelected: tab === 'works',
						},
						{
							icon: <EuiIcon type={PersonRegular} />,
							name: t('shared.users'),
							id: htmlIdGenerator()(),
							href: '/users',
							onClick: (e): void => {
								e.preventDefault();
								navigate({ href: '/users' });
							},
							isSelected: tab === 'users',
						},
					] as EuiSideNavItemType<any>[]
				).concat(
					auth.user?.userGroup === UserGroup.Admin
						? {
								icon: <EuiIcon type={ContentSettingsRegular} />,
								name: t('shared.manage'),
								id: htmlIdGenerator()(),
								href: '/admin',
								onClick: (e): void => {
									e.preventDefault();
									navigate({ href: '/admin' });
								},
								isSelected: tab === 'admin',
							}
						: [],
				),
			},
			...(isReadOnly
				? []
				: ([
						{
							name: t('shared.account'),
							id: htmlIdGenerator()(),
							items: auth.isAuthenticated
								? [
										{
											icon: (
												<EuiIcon type={PersonRegular} />
											),
											name: t('users.myProfile'),
											id: htmlIdGenerator()(),
											href: auth.user
												? EntryUrlMapper.details(
														auth.user,
													)
												: undefined,
											onClick: (e): void => {
												e.preventDefault();
												if (auth.user)
													navigate({
														href: EntryUrlMapper.details(
															auth.user,
														),
													});
											},
											isSelected:
												auth.user !== undefined &&
												pathname.startsWith(
													EntryUrlMapper.details(
														auth.user,
													),
												),
										},
										{
											icon: (
												<EuiIcon
													type={SettingsRegular}
												/>
											),
											name: t('users.settings'),
											id: htmlIdGenerator()(),
											href: '/settings',
											onClick: (e): void => {
												e.preventDefault();
												navigate({ href: '/settings' });
											},
											isSelected: tab === 'settings',
										},
										{
											icon: (
												<EuiIcon
													type={SignOutRegular}
												/>
											),
											name: t('auth.logOut'),
											id: htmlIdGenerator()(),
											onClick:
												async (): Promise<void> => {
													await authApi.logout();

													auth.setUser(undefined);

													localStorage.removeItem(
														'isAuthenticated',
													);

													navigate({ href: '/' });
												},
										},
									]
								: [
										{
											icon: (
												<EuiIcon
													type={
														PersonArrowLeftRegular
													}
												/>
											),
											name: t('auth.logIn'),
											id: htmlIdGenerator()(),
											onClick: loginDialog.show,
										},
										{
											icon: (
												<EuiIcon
													type={PersonAddRegular}
												/>
											),
											name: t('auth.register'),
											id: htmlIdGenerator()(),
											onClick: registerDialog.show,
											disabled:
												config.disableAccountCreation,
										},
									],
						},
					] as EuiSideNavItemType<any>[])),
		],
		[t, navigate, tab, pathname, auth, loginDialog, registerDialog],
	);

	return (
		<>
			<EuiSideNav
				heading={t('shared.navigation')}
				toggleOpenOnMobile={toggleOpenOnMobile}
				isOpenOnMobile={isSideNavOpenOnMobile}
				items={sideNav}
			/>

			{loginDialog.visible && (
				<LoginDialog
					onClose={loginDialog.close}
					onSuccess={(user): void => {
						auth.setUser(user);

						localStorage.setItem('isAuthenticated', 'true');
					}}
				/>
			)}

			{registerDialog.visible && (
				<RegisterDialog
					onClose={registerDialog.close}
					onSuccess={(): void => {
						// TODO
					}}
				/>
			)}
		</>
	);
};

export default SideNav;
