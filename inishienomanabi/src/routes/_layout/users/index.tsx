import UserList from '@/bootstrap/pages/UserList';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <UserList />;
};

export const Route = createFileRoute('/_layout/users/')({
	component: RouteComponent,
});
