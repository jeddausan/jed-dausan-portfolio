import { PanelNav } from '../components/Navbar';
import { Panel, PillButton } from '../components/ui';
import { usePageMeta } from '../lib/seo';

export default function NotFound() {
  usePageMeta({ title: 'Page not found', description: 'The page you are looking for does not exist.' });
  return (
    <div className="shell pt-3 sm:pt-5">
      <Panel image="images/art/hero.webp" className="min-h-[36rem]">
        <div className="inner flex min-h-[inherit] flex-col">
          <PanelNav />
          <div className="flex flex-1 flex-col justify-center pb-14">
            <p className="text-[15px] font-semibold text-accent-soft">Error 404</p>
            <h1 className="mt-3 text-[3rem] leading-none font-semibold tracking-[-0.04em] sm:text-[5rem]">Page not found</h1>
            <p className="mt-5 max-w-[26rem] text-white/75">The address may be mistyped, or the page has moved.</p>
            <div className="mt-8">
              <PillButton to="/" tone="light">
                Back to home
              </PillButton>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
