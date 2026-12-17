import SettingsIndex from '@/pages/settings/SettingsIndex';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <SettingsIndex />;
};

export const Route = createFileRoute('/settings/')({
	component: RouteComponent,
});
