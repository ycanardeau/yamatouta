import HomeIndex from '@/pages/home/HomeIndex';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <HomeIndex />;
};

export const Route = createFileRoute('/')({
	component: RouteComponent,
});
