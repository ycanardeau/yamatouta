import { hashtagApi } from '@/api/hashtagApi';
import { IHashtagDto } from '@/dto/IHashtagDto';
import { useParams } from '@tanstack/react-router';
import React from 'react';

export const useHashtagDetails = <T,>(
	factory: (hashtag: IHashtagDto) => T,
): [T | undefined] => {
	const { name } = useParams({ strict: false });

	if (name === undefined) throw new Error('name is undefined');

	const [hashtag, setHashtag] = React.useState<T>();

	React.useEffect(() => {
		hashtagApi
			.get({ name: name })
			.then((hashtag) => setHashtag(factory(hashtag)));
	}, [name, factory]);

	return [hashtag];
};
