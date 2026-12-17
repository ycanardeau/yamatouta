import TranslationEdit from '@/pages/translations/TranslationEdit';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <TranslationEdit />;
};

export const Route = createFileRoute('/translations/$id/edit')({
	component: RouteComponent,
});
