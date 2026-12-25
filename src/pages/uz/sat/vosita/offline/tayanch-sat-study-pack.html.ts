// Public static file; no request, account, answer or dynamic state is read.
import type { APIRoute } from 'astro';
import { offlinePackHtml } from '../../../../../lib/sat/offlinePack';
export const prerender = true;
export const GET: APIRoute = () => new Response(offlinePackHtml(), {
  headers: { 'Content-Type': 'text/html; charset=utf-8' },
});
