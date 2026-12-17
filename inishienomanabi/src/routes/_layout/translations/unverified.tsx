import { UnverifiedTranslations } from '@/bootstrap/pages/ReviewList';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <UnverifiedTranslations />;
};

export const Route = createFileRoute('/_layout/translations/unverified')({
	component: RouteComponent,
});
