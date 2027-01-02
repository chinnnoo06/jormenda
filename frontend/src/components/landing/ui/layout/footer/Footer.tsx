import { FooterBottomBar } from './FooterBottomBar';
import { FooterBrand } from './FooterBrand';
import { FooterContact } from './FooterContact';
import { FooterNav } from './FooterNav';

// Va después de la última sección, que ya trae su margen de abajo.
export const Footer = () => (
  <footer className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-4 pb-8 lg:px-8">
    <div className="flex flex-col gap-8 xl:flex-row">
      <FooterBrand />
      <div className="grid min-w-0 grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4 xl:w-9/12">
        <FooterNav />
        <FooterContact />
      </div>
    </div>
    <FooterBottomBar />
  </footer>
);
