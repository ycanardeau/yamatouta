import { UserProfile } from '@/bootstrap/pages/UserPages';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <UserProfile />;
};

export const Route = createFileRoute('/_layout/users/$username/profile')({
	component: RouteComponent,
});
