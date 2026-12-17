import { useArtistDetailsStore } from '@/pages/artists/ArtistDetails';
import ArtistQuotes from '@/pages/artists/ArtistQuotes';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <ArtistQuotes artistDetailsStore={useArtistDetailsStore()} />;
};

export const Route = createFileRoute('/artists/$id/_details/quotes')({
	component: RouteComponent,
});
