import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/seo';

export default function NotFound() {
  usePageMeta({ title: 'Page not found', description: 'The page you are looking for does not exist.' });
  return (
    <section className="flex min-h-[80svh] items-center pt-24">
      <div className="wrap">
        <p className="display text-[6rem] leading-none text-ink-faint sm:text-[9rem] dark:text-night-rule">404</p>
        <h1 className="display mt-4 text-[2.6rem] sm:text-[3.6rem]">This page isn’t in stock.</h1>
        <p className="muted mt-4 max-w-[30rem]">The address may be mistyped, or the page has moved.</p>
        <Link to="/" className="btn btn-primary mt-8">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
