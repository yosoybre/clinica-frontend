import { inject, TemplateRef } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Sort, SortDirection } from '@angular/material/sort';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BehaviorSubject,
  debounceTime,
  map,
  Observable,
  of,
  Subscription,
  switchMap,
  take,
} from 'rxjs';
import * as _ from 'lodash';
import { ConfirmationDialogService } from '../../shared/services/confirmation-dialog.service';

export class ListHandler<T> {
  enableQueryParams = true;
  data$!: Observable<T[]>;
  page: number = 1;
  limit: number = 15;
  sortBy: string = 'createdAt';
  order: SortDirection = 'desc';
  filters: { [key: string]: any } = {};
  pageSizeOptions: number[] = [15, 30, 50, 100];
  columns: {
    column: string;
    label: string;
    sortable: boolean;
    defaultSort?: boolean;
    defaultSortDirection?: SortDirection;
    template?: TemplateRef<any>;
  }[] = [];
  searchQuery: string = '';
  searchSubject = new BehaviorSubject<string>('');
  selectedItem!: T;

  protected subscriptions: Subscription[] = [];

  private confirmationDialogService = inject(ConfirmationDialogService);

  constructor(
    private service: {
      getAll: any;
      isLoading: boolean;
      totalItems: number;
    },
    protected route: ActivatedRoute,
    protected router: Router,
  ) {}

  init(): void {
    if (this.enableQueryParams) {
      this.subscriptions.push(
        this.searchSubject
          .pipe(
            debounceTime(300), // Espera 300 ms después de que el usuario deja de escribir
            switchMap((query) => {
              //this.replaceSearchTermInFilters(this.filters, query)
              return this.fetchData();
            }),
          )
          .subscribe((data) => {
            this.data$ = of(data.data);
            this.updateQueryParams(); // Actualizar parámetros de búsqueda en la URL
          }),
      );

      this.subscriptions.push(
        this.route.queryParams
          .pipe(
            switchMap((params) => {
              this.page = params['page'] ? +params['page'] : this.page;
              this.limit = params['limit'] ? +params['limit'] : this.limit;
              this.sortBy = params['sortBy'] || this.sortBy;
              this.order = params['order'] || this.order;
              this.searchQuery = params['search'] || this.searchQuery;
              if (this.searchQuery) {
                this.searchSubject.next(this.searchQuery);
              }
              this.filters = params['filters']
                ? JSON.parse(params['filters'])
                : this.filters;
              return this.fetchData();
            }),
          )
          .subscribe((data) => {
            this.data$ = of(data.data);
          }),
      );
    } else {
      this.data$ = this.fetchData().pipe(
        map((response) => response.data), // Extrae la propiedad 'data' del objeto
      );
    }
  }

  protected fetchData(): Observable<{ data: T[] }> {
    const filterReplaced = this.replaceSearchTermInFilters(
      this.filters,
      this.searchSubject.value,
    );

    return this.service.getAll(
      {
        page: this.page,
        limit: this.limit,
        sortBy: this.sortBy,
        order: this.order,
        filters: filterReplaced,
      },
      this.searchSubject.value,
    );
  }

  protected updateQueryParams(): void {
    if (this.enableQueryParams) {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          page: this.searchQuery ? 1 : this.page,
          limit: this.limit,
          sortBy: this.sortBy,
          order: this.order,
          search: this.searchSubject.value,
          filters: JSON.stringify(this.filters),
        },
        queryParamsHandling: 'merge',
      });
    }
  }

  // Método para actualizar el término de búsqueda y trigger debounce
  onSearch(query: string): void {
    this.searchQuery = query;
    this.searchSubject.next(query); // Emite el nuevo valor del término de búsqueda
    //this.updateQueryParams();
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

  public onFilterChange(newFilters: { [key: string]: any }): void {
    this.filters = this.replaceSearchTermInFilters(
      newFilters,
      this.searchSubject.value,
    );

    this.updateQueryParams();
  }

  get isLoading(): boolean {
    return this.service.isLoading;
  }

  get totalItems(): number {
    return this.service.totalItems;
  }

  handlePaginationChange(page: PageEvent): void {
    this.onLimitChange(page.pageSize);
    this.onPageChange(page.pageIndex + 1);
  }

  handleSortChange(event: Sort) {
    const { active, direction } = event;

    this.onSortChange(active, direction);
  }

  getCellValue(row: any, columnKey: string): any {
    return row[columnKey]; // Devuelve el valor correspondiente a la clave de columna
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.onSearch('');
  }

  protected clearQueryParams() {
    // Elimina los query params manteniendo la ruta actual
    this.router.navigate([], {
      queryParams: {}, // Establece un objeto vacío para eliminar los query params
      queryParamsHandling: 'merge', // Mantiene otros valores si es necesario
    });
  }

  private replaceSearchTermInFilters(filters = {}, searchTerm: string): object {
    function createAccentInsensitiveRegex(term: string): string {
      return term
        .replace(/a/g, '[aàáâäãå]')
        .replace(/e/g, '[eèéêë]')
        .replace(/i/g, '[iìíîï]')
        .replace(/o/g, '[oòóôöõ]')
        .replace(/u/g, '[uùúûü]')
        .replace(/n/g, '[nñ]')
        .replace(/A/g, '[AÀÁÂÄÃÅ]')
        .replace(/E/g, '[EÈÉÊË]')
        .replace(/I/g, '[IÌÍÎÏ]')
        .replace(/O/g, '[OÒÓÔÖÕ]')
        .replace(/U/g, '[UÙÚÛÜ]')
        .replace(/N/g, '[NÑ]');
    }

    // Crea la expresión regex insensible a acentos y mayúsculas
    const searchRegex = createAccentInsensitiveRegex(searchTerm.trim());

    const filterString = JSON.stringify(filters);
    const filterStringReplaced = filterString.replaceAll(
      '{SEARCH_TERM}',
      searchRegex,
    );
    return JSON.parse(filterStringReplaced);
  }

  get columnNames(): string[] {
    return this.columns.map((col) => col.column);
  }

  openConfirmation(
    title: string,
    message: string,
    confirmText: string,
    cancelText: string,
    actionConfirm?: () => any,
  ): void {
    this.subscriptions.push(
      this.confirmationDialogService
        .confirm({
          title,
          message,
          confirmText,
          cancelText,
        })
        .subscribe((confirmed) => {
          if (confirmed && actionConfirm) {
            actionConfirm();
          }
        }),
    );
  }
}
