import TranslationDetails from '@/pages/translations/TranslationDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <TranslationDetails />;
};

export const Route = createFileRoute('/translations/$id/_details')({
	component: RouteComponent,
});
