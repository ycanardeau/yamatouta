import WorkCreate from '@/pages/works/WorkCreate';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <WorkCreate />;
};

export const Route = createFileRoute('/works/create')({
	component: RouteComponent,
});
