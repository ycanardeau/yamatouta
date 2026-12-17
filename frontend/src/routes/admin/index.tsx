import AdminIndex from '@/pages/admin/AdminIndex';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <AdminIndex />;
};

export const Route = createFileRoute('/admin/')({
	component: RouteComponent,
});
