import { ReopenedTranslations } from '@/bootstrap/pages/ReviewList';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <ReopenedTranslations />;
};

export const Route = createFileRoute('/_layout/translations/reopened')({
	component: RouteComponent,
});
