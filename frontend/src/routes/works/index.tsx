import WorkIndex from '@/pages/works/WorkIndex';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <WorkIndex />;
};

export const Route = createFileRoute('/works/')({
	component: RouteComponent,
});
