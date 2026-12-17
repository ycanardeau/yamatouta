import Help from '@/bootstrap/pages/Help';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <Help />;
};

export const Route = createFileRoute('/_layout/help')({
	component: RouteComponent,
});
