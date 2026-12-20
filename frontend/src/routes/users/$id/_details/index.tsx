import UserBasicInfo from '@/pages/users/UserBasicInfo';
import { useUserDetailsStore } from '@/pages/users/UserDetails';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement => {
	return <UserBasicInfo userDetailsStore={useUserDetailsStore()} />;
};

export const Route = createFileRoute('/users/$id/_details/')({
	component: RouteComponent,
});
