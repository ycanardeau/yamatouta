import TranslationList from '@/bootstrap/pages/TranslationList';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <TranslationList />;
};

export const Route = createFileRoute('/_layout/translations/')({
	component: RouteComponent,
});
