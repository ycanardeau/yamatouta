import { EuiLink, EuiLinkAnchorProps } from '@elastic/eui';
import { useNavigate } from '@tanstack/react-router';
import React from 'react';

type LinkProps = Omit<EuiLinkAnchorProps, 'href' | 'onClick'> & { to: string };

export const Link = ({ to, ...props }: LinkProps): React.ReactElement => {
	const navigate = useNavigate();

	return (
		<EuiLink
			{...props}
			href={to}
			onClick={(e): void => {
				e.preventDefault();
				navigate({ href: to });
			}}
		/>
	);
};
