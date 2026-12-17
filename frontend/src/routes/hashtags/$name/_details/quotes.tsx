import { useHashtagDetailsStore } from '@/pages/hashtags/HashtagDetails';
import HashtagQuotes from '@/pages/hashtags/HashtagQuotes';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <HashtagQuotes hashtagDetailsStore={useHashtagDetailsStore()} />;
};

export const Route = createFileRoute('/hashtags/$name/_details/quotes')({
	component: RouteComponent,
});
