import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Exclude dynamic routes with params from prerender
  { path: 'product/:id', renderMode: RenderMode.Server },
  { path: 'product/:id/reviews', renderMode: RenderMode.Server },
  // Profile is user-specific; avoid prerender
  { path: 'profile', renderMode: RenderMode.Server },
  // Default: prerender other routes
  { path: '**', renderMode: RenderMode.Prerender }
];
