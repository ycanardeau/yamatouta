import { UserTranslations } from '@/bootstrap/pages/UserPages';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <UserTranslations />;
};

export const Route = createFileRoute('/_layout/users/$username/translations')({
	component: RouteComponent,
});
