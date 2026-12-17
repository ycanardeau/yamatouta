import TranslationIndex from '@/pages/translations/TranslationIndex';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <TranslationIndex />;
};

export const Route = createFileRoute('/translations/')({
	component: RouteComponent,
});
