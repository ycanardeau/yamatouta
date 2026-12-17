import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
	// TODO: Create a home page.
	beforeLoad: () => {
		throw redirect({ to: '/translations', replace: true });
	},
});
