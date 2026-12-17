import ArtistBasicInfo from '@/pages/artists/ArtistBasicInfo';
import { useArtistDetailsStore } from '@/pages/artists/ArtistDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <ArtistBasicInfo artistDetailsStore={useArtistDetailsStore()} />;
};

export const Route = createFileRoute('/artists/$id/_details/')({
	component: RouteComponent,
});
