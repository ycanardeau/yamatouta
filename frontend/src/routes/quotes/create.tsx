import QuoteCreate from '@/pages/quotes/QuoteCreate';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <QuoteCreate />;
};

export const Route = createFileRoute('/quotes/create')({
	component: RouteComponent,
});
