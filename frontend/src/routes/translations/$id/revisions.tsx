import TranslationHistory from '@/pages/translations/TranslationHistory';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <TranslationHistory />;
};

export const Route = createFileRoute('/translations/$id/revisions')({
	component: RouteComponent,
});
