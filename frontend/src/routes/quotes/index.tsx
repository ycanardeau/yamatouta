import QuoteIndex from '@/pages/quotes/QuoteIndex';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <QuoteIndex />;
};

export const Route = createFileRoute('/quotes/')({
	component: RouteComponent,
});
