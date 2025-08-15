// middleware.js (sample for Next.js projects)
import { NextResponse } from 'next/server';
export function middleware(req) {
  const url = req.nextUrl.clone();
  const country = req.geo?.country || '';
  const arCountries = ['AE','SA','EG','KW','QA','BH','OM','JO','LB','IQ','LY','YE','SD','MA','DZ','TN'];
  if (arCountries.includes(country) && !url.pathname.startsWith('/ar/')) {
    url.pathname = '/ar/index.html';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}