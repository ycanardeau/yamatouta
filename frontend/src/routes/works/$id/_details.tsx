import WorkDetails from '@/pages/works/WorkDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <WorkDetails />;
};

export const Route = createFileRoute('/works/$id/_details')({
	component: RouteComponent,
});
