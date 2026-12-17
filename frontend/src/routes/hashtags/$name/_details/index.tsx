import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <></>;
};

export const Route = createFileRoute('/hashtags/$name/_details/')({
	component: RouteComponent,
});
