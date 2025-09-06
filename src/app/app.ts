import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar';
import { SearchBar } from './shared/components/search-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar,SearchBar],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  searchQuery = signal('');
  onSearch(q: string) { this.searchQuery.set(q); }
}
