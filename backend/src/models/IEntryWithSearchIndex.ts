import { EntrySearchIndex } from '@/models/Entry';
import { NgramConverter } from '@/services/NgramConverter';
import { Ref } from '@mikro-orm/core';

export interface IEntryWithSearchIndex<TSearchIndex extends EntrySearchIndex> {
	searchIndex: Ref<TSearchIndex>;
	updateSearchIndex(ngramConverter: NgramConverter): void;
}
