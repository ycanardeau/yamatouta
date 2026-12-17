import TranslationCreate from '@/pages/translations/TranslationCreate';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <TranslationCreate />;
};

export const Route = createFileRoute('/translations/create')({
	component: RouteComponent,
});
