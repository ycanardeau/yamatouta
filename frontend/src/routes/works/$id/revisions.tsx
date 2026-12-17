import WorkHistory from '@/pages/works/WorkHistory';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <WorkHistory />;
};

export const Route = createFileRoute('/works/$id/revisions')({
	component: RouteComponent,
});
