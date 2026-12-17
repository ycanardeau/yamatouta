import { userApi } from '@/api/userApi';
import { IUserDto } from '@/dto/IUserDto';
import { useParams } from '@tanstack/react-router';
import React from 'react';

export const useUserDetails = <T,>(
	factory: (user: IUserDto) => T,
): [T | undefined] => {
	const { id } = useParams({ strict: false });

	const [user, setUser] = React.useState<T>();

	React.useEffect(() => {
		userApi
			.get({
				id: Number(id),
			})
			.then((user) => setUser(factory(user)));
	}, [id, factory]);

	return [user];
};
