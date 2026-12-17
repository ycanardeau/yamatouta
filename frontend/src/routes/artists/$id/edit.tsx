import ArtistEdit from '@/pages/artists/ArtistEdit';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <ArtistEdit />;
};

export const Route = createFileRoute('/artists/$id/edit')({
	component: RouteComponent,
});
