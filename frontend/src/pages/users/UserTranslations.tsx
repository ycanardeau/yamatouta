import { TranslationSearchOptions } from '@/components/translations/TranslationSearchOptions';
import { TranslationSearchTable } from '@/components/translations/TranslationSearchTable';
import { useYamatoutaTitle } from '@/components/useYamatoutaTitle';
import { TranslationSearchStore } from '@/stores/translations/TranslationSearchStore';
import { UserDetailsStore } from '@/stores/users/UserDetailsStore';
import { useLocationState } from '@aigamo/route-sphere/tanstack-router';
import { EuiSpacer } from '@elastic/eui';
import { observer } from 'mobx-react-lite';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface UserTranslationsProps {
	userDetailsStore: UserDetailsStore;
}

const UserTranslations = observer(
	({ userDetailsStore }: UserTranslationsProps): React.ReactElement => {
		const user = userDetailsStore.user;

		const translationSearchStore = React.useMemo(() => {
			const translationSearchStore = new TranslationSearchStore();
			translationSearchStore.actorId = user.id;
			return translationSearchStore;
		}, [user]);

		const { t, ready } = useTranslation();

		useYamatoutaTitle(
			`${t('shared.user')} "${user.name}" - ${t('shared.words')}`,
			ready,
		);

		useLocationState(translationSearchStore);

		return (
			<>
				<TranslationSearchOptions store={translationSearchStore} />

				<EuiSpacer size="m" />

				<TranslationSearchTable store={translationSearchStore} />
			</>
		);
	},
);

export default UserTranslations;
