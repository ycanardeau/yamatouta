import QuoteBasicInfo from '@/pages/quotes/QuoteBasicInfo';
import { useQuoteDetailsStore } from '@/pages/quotes/QuoteDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <QuoteBasicInfo quote={useQuoteDetailsStore().quote} />;
};

export const Route = createFileRoute('/quotes/$id/_details/')({
	component: RouteComponent,
});
