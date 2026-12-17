import HashtagIndex from '@/pages/hashtags/HashtagIndex';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <HashtagIndex />;
};

export const Route = createFileRoute('/hashtags/')({
	component: RouteComponent,
});
