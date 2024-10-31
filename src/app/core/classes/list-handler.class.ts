import { TemplateRef } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Sort, SortDirection } from '@angular/material/sort';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, switchMap } from 'rxjs';


export class ListHandler<T> {
  data$!: Observable<T[]>;
  page: number = 1;
  limit: number = 10;
  sortBy: string = 'createdAt';
  order: SortDirection = 'desc';
  filters: { [key: string]: any } = {};
  columns: {
    column: string;
    label: string;
    sortable: boolean;
    defaultSort?: boolean;
    defaultSortDirection?: SortDirection;
    template?: TemplateRef<any>;
  }[] = [];

  constructor(
    private service: {
      getAll: (params: { [key: string]: any }) => Observable<{ data: T[] }>;
      isLoading: boolean;
      totalItems: number;
    },
    private route: ActivatedRoute,
    private router: Router
  ) {}

  init(): void {
    this.route.queryParams
      .pipe(
        switchMap((params) => {
          this.page = params['page'] ? +params['page'] : this.page;
          this.limit = params['limit'] ? +params['limit'] : this.limit;
          this.sortBy = params['sortBy'] || this.sortBy;
          this.order = params['order'] || this.order;
          this.filters = params['filters']
            ? JSON.parse(params['filters'])
            : this.filters;
          return this.fetchData();
        })
      )
      .subscribe((data) => {
        this.data$ = of(data.data);
      });
  }

  private fetchData(): Observable<{ data: T[] }> {
    return this.service.getAll({
      page: this.page,
      limit: this.limit,
      sortBy: this.sortBy,
      order: this.order,
      filters: this.filters,
    });
  }

  private updateQueryParams(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        page: this.page,
        limit: this.limit,
        sortBy: this.sortBy,
        order: this.order,
        filters: JSON.stringify(this.filters),
      },
      queryParamsHandling: 'merge',
    });
  }

  private onPageChange(newPage: number): void {
    this.page = newPage;
    this.updateQueryParams();
  }

  private onLimitChange(newLimit: number): void {
    this.limit = newLimit;
    this.updateQueryParams();
  }

  private onSortChange(newSortBy: string, newOrder: SortDirection): void {
    this.sortBy = newSortBy;
    this.order = newOrder;
    this.updateQueryParams();
  }

  private onFilterChange(newFilters: { [key: string]: any }): void {
    this.filters = newFilters;
    this.updateQueryParams();
  }

  get isLoading(): boolean {
    return this.service.isLoading;
  }

  get totalItems(): number {
    return this.service.totalItems;
  }

  handlePaginationChange(page: PageEvent): void {
    this.onPageChange(page.pageIndex + 1);
  }

  handleSortChange(event: Sort) {
    const { active, direction } = event;

    this.onSortChange(active, direction)

  }

  getCellValue(row: any, columnKey: string): any {
    return row[columnKey]; // Devuelve el valor correspondiente a la clave de columna
  }

  get columnNames(): string[] {
    return this.columns.map((col) => col.column);
  }
}
