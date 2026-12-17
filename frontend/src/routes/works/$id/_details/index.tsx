import WorkBasicInfo from '@/pages/works/WorkBasicInfo';
import { useWorkDetailsStore } from '@/pages/works/WorkDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <WorkBasicInfo work={useWorkDetailsStore().work} />;
};

export const Route = createFileRoute('/works/$id/_details/')({
	component: RouteComponent,
});
