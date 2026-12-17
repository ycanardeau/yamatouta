import { translationApi } from '@/api/translationApi';
import { ITranslationDto } from '@/dto/ITranslationDto';
import { TranslationOptionalField } from '@/models/translations/TranslationOptionalField';
import { useParams } from '@tanstack/react-router';
import React from 'react';

export const useTranslationDetails = <T,>(
	factory: (translation: ITranslationDto) => T,
): [T | undefined] => {
	const { id } = useParams({ strict: false });

	const [translation, setTranslation] = React.useState<T>();

	React.useEffect(() => {
		translationApi
			.get({
				id: Number(id),
				fields: Object.values(TranslationOptionalField),
			})
			.then((translation) => setTranslation(factory(translation)));
	}, [id, factory]);

	return [translation];
};
