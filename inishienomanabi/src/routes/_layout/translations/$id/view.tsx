import TranslationView from '@/bootstrap/pages/TranslationView';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <TranslationView />;
};

export const Route = createFileRoute('/_layout/translations/$id/view')({
	component: RouteComponent,
});
