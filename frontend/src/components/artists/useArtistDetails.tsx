import { artistApi } from '@/api/artistApi';
import { IArtistDto } from '@/dto/IArtistDto';
import { ArtistOptionalField } from '@/models/artists/ArtistOptionalField';
import { useParams } from '@tanstack/react-router';
import React from 'react';

export const useArtistDetails = <T,>(
	factory: (artist: IArtistDto) => T,
): [T | undefined] => {
	const { id } = useParams({ strict: false });

	const [artist, setArtist] = React.useState<T>();

	React.useEffect(() => {
		artistApi
			.get({
				id: Number(id),
				fields: Object.values(ArtistOptionalField),
			})
			.then((artist) => setArtist(factory(artist)));
	}, [id, factory]);

	return [artist];
};
