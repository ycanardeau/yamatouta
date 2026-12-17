import UserIndex from '@/pages/users/UserIndex';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <UserIndex />;
};

export const Route = createFileRoute('/users/')({
	component: RouteComponent,
});
