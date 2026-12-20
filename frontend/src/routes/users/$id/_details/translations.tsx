import { useUserDetailsStore } from '@/pages/users/UserDetails';
import UserTranslations from '@/pages/users/UserTranslations';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <UserTranslations userDetailsStore={useUserDetailsStore()} />;
};

export const Route = createFileRoute('/users/$id/_details/translations')({
	component: RouteComponent,
});
