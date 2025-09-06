import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchService } from '../../core/services/search.service';
import { CategoryService } from '../../core/services/category.service';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css'],
})
export class ProductList implements OnInit {
  private productSvc = inject(ProductService);
  private categorySvc = inject(CategoryService);
  private searchSvc = inject(SearchService);

  products = signal<any[]>([]);
  categories = signal<string[]>([]);
  selectedCategory = signal<string | null>(null);

  // ✅ replace "name" with "newest"
  sortBy = signal<'price-asc' | 'price-desc' | 'newest' | null>(null);

  page = signal(1);
  perPage = 8;

  filteredProducts = computed(() => {
    let list = this.products() ?? [];

    // Category filter
    const cat = this.selectedCategory();
    if (cat) list = list.filter((p) => p.category === cat);

    // Search filter
    const q = this.searchSvc.query();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q.toLowerCase()) ||
          p.description.toLowerCase().includes(q.toLowerCase())
      );
    }

    // ✅ Sorting
    const sort = this.sortBy();
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'newest') list = [...list].sort((a, b) => b.id - a.id); // higher id = newer

    // Pagination
    const start = (this.page() - 1) * this.perPage;
    return list.slice(start, start + this.perPage);
  });

  ngOnInit() {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts() {
    this.productSvc.getAll().subscribe({
      next: (data) => {
        console.log('Products fetched:', data);
        this.products.set(data ?? []);
      },
      error: (err) => {
        console.error('Error fetching products', err);
        this.products.set([]);
      },
    });
  }

  loadCategories() {
    this.categorySvc.getCategories().subscribe({
      next: (data) => {
        console.log('Categories fetched:', data);
        this.categories.set(data ?? []);
      },
      error: (err) => {
        console.error('Error fetching categories', err);
        this.categories.set([]);
      },
    });
  }

  filterByCategory(category: string | null) {
    this.selectedCategory.set(category);
    this.page.set(1);
  }

  changeSort(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.sortBy.set(value as any);
  }

  nextPage() {
    this.page.update((p) => p + 1);
  }

  prevPage() {
    this.page.update((p) => Math.max(1, p - 1));
  }
}
