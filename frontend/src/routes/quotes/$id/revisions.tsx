import QuoteHistory from '@/pages/quotes/QuoteHistory';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <QuoteHistory />;
};

export const Route = createFileRoute('/quotes/$id/revisions')({
	component: RouteComponent,
});
