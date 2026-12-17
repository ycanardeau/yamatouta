import TaggedTranslations from '@/bootstrap/pages/TaggedTranslations';
import { createFileRoute } from '@tanstack/react-router';
import React from 'react';

const RouteComponent = (): React.ReactElement | null => {
	return <TaggedTranslations />;
};

export const Route = createFileRoute('/_layout/translations/tagged/$tagName')({
	component: RouteComponent,
});
