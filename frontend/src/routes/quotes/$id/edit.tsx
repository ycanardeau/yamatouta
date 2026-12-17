import QuoteEdit from '@/pages/quotes/QuoteEdit';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <QuoteEdit />;
};

export const Route = createFileRoute('/quotes/$id/edit')({
	component: RouteComponent,
});
