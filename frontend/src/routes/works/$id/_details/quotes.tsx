import { useWorkDetailsStore } from '@/pages/works/WorkDetails';
import WorkQuotes from '@/pages/works/WorkQuotes';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <WorkQuotes workDetailsStore={useWorkDetailsStore()} />;
};

export const Route = createFileRoute('/works/$id/_details/quotes')({
	component: RouteComponent,
});
