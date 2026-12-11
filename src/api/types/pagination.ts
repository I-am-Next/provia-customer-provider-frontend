export interface Pageable {
  pageNumber: number;
  pageSize: number;
  sort: Sort;
  offset: number;
  unpaged: boolean;
  paged: boolean;
}

export interface Sort {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

export interface PageResponse<T> {
  content: T[];

  pageable: Pageable;

  last: boolean;

  totalElements: number;

  totalPages: number;

  size: number;

  number: number;

  first: boolean;

  numberOfElements: number;

  sort: Sort;

  empty: boolean;
}
