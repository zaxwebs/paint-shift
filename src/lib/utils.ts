import { cn } from '$lib/utils/cn';

export { cn };

export type WithElementRef<T> = T & {
	ref?: HTMLElement | null;
};

export type WithoutChildrenOrChild<T> = Omit<T, 'children' | 'child'>;
