import { PopularTranslations } from '@/bootstrap/pages/TopTranslations';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <PopularTranslations />;
};

export const Route = createFileRoute('/_layout/translations/popular')({
	component: RouteComponent,
});
