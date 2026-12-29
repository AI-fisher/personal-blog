export interface PaginationProps {
  page: number;
  pageCount: number;
  getPageLink: (page: number) => string;
}
