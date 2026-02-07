import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Error } from "./components/error/error";
import { Blog } from "./components/blog/blog";
import { Navbar } from "./components/navbar/navbar";
import { Footer } from "./components/footer/footer";
import { BlogDetail } from './components/blog-detail/blog-detail';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app1');
}
