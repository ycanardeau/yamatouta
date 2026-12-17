import HashtagDetails from '@/pages/hashtags/HashtagDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <HashtagDetails />;
};

export const Route = createFileRoute('/hashtags/$name/_details')({
	component: RouteComponent,
});
