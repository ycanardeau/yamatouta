// Thin wrappers that keep React Router's string-based API on top of TanStack
// Router, so links and query strings stay exactly as on inishienomanabi.net.
import {
	useNavigate,
	useLocation as useTanStackLocation,
	useParams as useTanStackParams,
} from '@tanstack/react-router';
import React from 'react';

export { Outlet } from '@tanstack/react-router';

export const useLocation = (): { pathname: string; search: string } => {
	const location = useTanStackLocation();
	return { pathname: location.pathname, search: location.searchStr };
};

export const useParams = (): Record<string, string | undefined> =>
	useTanStackParams({ strict: false }) as Record<string, string | undefined>;

export const useSearchParams = (): [URLSearchParams] => {
	const { search } = useLocation();
	return [React.useMemo(() => new URLSearchParams(search), [search])];
};

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
	to: string;
};

export const Link = ({
	to,
	onClick,
	...props
}: LinkProps): React.ReactElement => {
	const navigate = useNavigate();

	return (
		<a
			{...props}
			href={to}
			onClick={(e): void => {
				onClick?.(e);
				if (
					e.defaultPrevented ||
					e.button !== 0 ||
					e.metaKey ||
					e.ctrlKey ||
					e.shiftKey ||
					e.altKey ||
					props.target
				)
					return;
				e.preventDefault();
				void navigate({ href: to });
			}}
		/>
	);
};

export const Navigate = ({
	to,
	replace,
}: {
	to: string;
	replace?: boolean;
}): null => {
	const navigate = useNavigate();

	React.useEffect(() => {
		void navigate({ href: to, replace });
	}, [navigate, to, replace]);

	return null;
};
