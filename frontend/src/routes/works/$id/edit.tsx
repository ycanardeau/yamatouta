import WorkEdit from '@/pages/works/WorkEdit';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <WorkEdit />;
};

export const Route = createFileRoute('/works/$id/edit')({
	component: RouteComponent,
});
