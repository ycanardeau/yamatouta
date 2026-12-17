import { workApi } from '@/api/workApi';
import { IWorkDto } from '@/dto/IWorkDto';
import { WorkOptionalField } from '@/models/works/WorkOptionalField';
import { useParams } from '@tanstack/react-router';
import React from 'react';

export const useWorkDetails = <T,>(
	factory: (work: IWorkDto) => T,
): [T | undefined] => {
	const { id } = useParams({ strict: false });

	const [work, setWork] = React.useState<T>();

	React.useEffect(() => {
		workApi
			.get({
				id: Number(id),
				fields: Object.values(WorkOptionalField),
			})
			.then((work) => setWork(factory(work)));
	}, [id, factory]);

	return [work];
};
