import { EntryType } from '@/models/EntryType';
import { IEntryWithEntryType } from '@/models/IEntryWithEntryType';

export class EntryUrlMapper {
	static details(entry: IEntryWithEntryType<EntryType>): string {
		switch (entry.entryType) {
			case EntryType.Artist:
				return `/artists/${entry.id}`;

			case EntryType.Quote:
				return `/quotes/${entry.id}`;

			case EntryType.Translation:
				return `/translations/${entry.id}`;

			case EntryType.User:
				return `/users/${entry.id}`;

			case EntryType.Work:
				return `/works/${entry.id}`;
		}
	}

	// The default tab of artists and works.
	static quotes(
		entry: IEntryWithEntryType<EntryType.Artist | EntryType.Work>,
	): string {
		return `${EntryUrlMapper.details(entry)}/quotes`;
	}

	// The words added by a user.
	static translations(entry: IEntryWithEntryType<EntryType.User>): string {
		return `${EntryUrlMapper.details(entry)}/translations`;
	}

	static edit(entry: IEntryWithEntryType<EntryType>): string {
		return `${EntryUrlMapper.details(entry)}/edit`;
	}

	static revisions(entry: IEntryWithEntryType<EntryType>): string {
		return `${EntryUrlMapper.details(entry)}/revisions`;
	}
}
