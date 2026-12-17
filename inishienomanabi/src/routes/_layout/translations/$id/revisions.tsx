import TranslationRevisions from '@/bootstrap/pages/TranslationRevisions';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <TranslationRevisions />;
};

export const Route = createFileRoute('/_layout/translations/$id/revisions')({
	component: RouteComponent,
});
