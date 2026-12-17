import { NewestTranslations } from '@/bootstrap/pages/TopTranslations';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <NewestTranslations />;
};

export const Route = createFileRoute('/_layout/translations/newest')({
	component: RouteComponent,
});
