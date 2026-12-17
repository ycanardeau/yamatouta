import { JapaneseRedirect } from '@/shared/redirects';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <JapaneseRedirect />;
};

export const Route = createFileRoute('/ja-ojp/$query')({
	component: RouteComponent,
});
