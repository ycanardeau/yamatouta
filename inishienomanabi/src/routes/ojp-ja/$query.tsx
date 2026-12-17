import { YamatokotobaRedirect } from '@/shared/redirects';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <YamatokotobaRedirect />;
};

export const Route = createFileRoute('/ojp-ja/$query')({
	component: RouteComponent,
});
