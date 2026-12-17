import ArtistDetails from '@/pages/artists/ArtistDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <ArtistDetails />;
};

export const Route = createFileRoute('/artists/$id/_details')({
	component: RouteComponent,
});
