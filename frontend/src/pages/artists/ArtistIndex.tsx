import { ArtistPage } from '@/components/artists/ArtistPage';
import { ArtistSearchOptions } from '@/components/artists/ArtistSearchOptions';
import { ArtistSearchTable } from '@/components/artists/ArtistSearchTable';
import { useAuth } from '@/components/useAuth';
import { useYamatoutaTitle } from '@/components/useYamatoutaTitle';
import { Permission } from '@/models/Permission';
import { ArtistSearchStore } from '@/stores/artists/ArtistSearchStore';
import { useLocationState } from '@aigamo/route-sphere/tanstack-router';
import { EuiButton, EuiSpacer } from '@elastic/eui';
import { AddRegular } from '@fluentui/react-icons';
import { useNavigate } from '@tanstack/react-router';
import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';

const ArtistIndex = observer((): React.ReactElement => {
	const { t, ready } = useTranslation();

	const [store] = React.useState(() => new ArtistSearchStore());

	useYamatoutaTitle(t('shared.artists'), ready);

	useLocationState(store);

	const navigate = useNavigate();

	const auth = useAuth();

	return (
		<ArtistPage
			pageHeaderProps={{
				pageTitle: t('shared.artists'),
				rightSideItems: [
					<EuiButton
						size="s"
						href="/artists/create"
						onClick={(e: any): void => {
							e.preventDefault();
							navigate({ href: '/artists/create' });
						}}
						isDisabled={
							!auth.permissionContext.hasPermission(
								Permission.CreateArtists,
							)
						}
						iconType={AddRegular}
					>
						{t('artists.addArtist')}
					</EuiButton>,
				],
			}}
		>
			<ArtistSearchOptions store={store} />

			<EuiSpacer size="m" />

			<ArtistSearchTable store={store} />
		</ArtistPage>
	);
});

export default ArtistIndex;
