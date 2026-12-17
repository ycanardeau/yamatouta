import { useNavigate } from '@tanstack/react-router';
import React from 'react';

// Redirects after the commit instead of during it like `<Navigate>`,
// which would re-render the side navigation in a nested update loop.
export const RedirectToHome = (): null => {
	const navigate = useNavigate();

	React.useEffect(() => {
		void navigate({ to: '/translations', replace: true });
	}, [navigate]);

	return null;
};
