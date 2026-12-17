import Home from '@/bootstrap/pages/Home';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <Home />;
};

export const Route = createFileRoute('/_layout/')({
	component: RouteComponent,
});
