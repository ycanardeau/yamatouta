import { quoteApi } from '@/api/quoteApi';
import { IQuoteDto } from '@/dto/IQuoteDto';
import { QuoteOptionalField } from '@/models/quotes/QuoteOptionalField';
import { useParams } from '@tanstack/react-router';
import React from 'react';

export const useQuoteDetails = <T,>(
	factory: (quote: IQuoteDto) => T,
): [T | undefined] => {
	const { id } = useParams({ strict: false });

	const [quote, setQuote] = React.useState<T>();

	React.useEffect(() => {
		quoteApi
			.get({
				id: Number(id),
				fields: Object.values(QuoteOptionalField),
			})
			.then((quote) => setQuote(factory(quote)));
	}, [id, factory]);

	return [quote];
};
