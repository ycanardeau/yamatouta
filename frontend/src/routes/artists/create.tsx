import ArtistCreate from '@/pages/artists/ArtistCreate';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <ArtistCreate />;
};

export const Route = createFileRoute('/artists/create')({
	component: RouteComponent,
});
