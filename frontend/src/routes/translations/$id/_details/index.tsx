import TranslationBasicInfo from '@/pages/translations/TranslationBasicInfo';
import { useTranslationDetailsStore } from '@/pages/translations/TranslationDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return (
		<TranslationBasicInfo
			translation={useTranslationDetailsStore().translation}
		/>
	);
};

export const Route = createFileRoute('/translations/$id/_details/')({
	component: RouteComponent,
});
