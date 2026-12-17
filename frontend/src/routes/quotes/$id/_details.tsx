import QuoteDetails from '@/pages/quotes/QuoteDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <QuoteDetails />;
};

export const Route = createFileRoute('/quotes/$id/_details')({
	component: RouteComponent,
});
