import ArtistIndex from '@/pages/artists/ArtistIndex';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <ArtistIndex />;
};

export const Route = createFileRoute('/artists/')({
	component: RouteComponent,
});
