// ===== main.ts =====
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import 'zone.js';  // Included with Angular CLI.

bootstrapApplication(AppComponent).catch((err) => console.error(err));