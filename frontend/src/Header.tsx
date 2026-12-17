import {
	EuiHeader,
	EuiHeaderLink,
	EuiHeaderSection,
	EuiHeaderSectionItem,
} from '@elastic/eui';
import { useNavigate } from '@tanstack/react-router';
import React from 'react';

const Header = (): React.ReactElement => {
	const navigate = useNavigate();

	return (
		<EuiHeader position="fixed">
			<EuiHeaderSection grow={false}>
				<EuiHeaderSectionItem>
					<EuiHeaderLink
						href="/"
						onClick={(
							e: React.MouseEvent<HTMLAnchorElement>,
						): void => {
							e.preventDefault();
							navigate({ href: '/' });
						}}
					>
						やまとうた
					</EuiHeaderLink>
				</EuiHeaderSectionItem>
			</EuiHeaderSection>

			<EuiHeaderSection side="right">
				<EuiHeaderSectionItem></EuiHeaderSectionItem>
			</EuiHeaderSection>
		</EuiHeader>
	);
};

export default Header;
