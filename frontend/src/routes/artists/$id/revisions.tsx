import ArtistHistory from '@/pages/artists/ArtistHistory';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <ArtistHistory />;
};

export const Route = createFileRoute('/artists/$id/revisions')({
	component: RouteComponent,
});
