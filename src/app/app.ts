import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  template: `<app-navbar />
<main class="app-main">
  <router-outlet />
</main>
<style>
  :host {
    font-family: 'Inter', sans-serif;
    margin: 0;
    padding: 0;
  }
  .app-main {
    min-height: calc(100vh - 70px);
  }
</style>`,
  styles: []
})
export class App {}
