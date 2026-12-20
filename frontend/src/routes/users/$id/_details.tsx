import UserDetails from '@/pages/users/UserDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <UserDetails />;
};

export const Route = createFileRoute('/users/$id/_details')({
	component: RouteComponent,
});
