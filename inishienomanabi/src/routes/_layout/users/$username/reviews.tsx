import { UserReviews } from '@/bootstrap/pages/UserPages';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <UserReviews />;
};

export const Route = createFileRoute('/_layout/users/$username/reviews')({
	component: RouteComponent,
});
