import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponentDemo } from './component-demo/component-demo';

@Component({
  selector: 'app-root',
  imports: [ComponentDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('02_angular_components');
}
