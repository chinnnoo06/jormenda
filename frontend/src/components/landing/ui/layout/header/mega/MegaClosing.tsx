import { Link } from 'react-router';
import { HiOutlineArrowLongRight } from 'react-icons/hi2';

export const MegaClosing = ({ to: [label, href] }: { to: [string, string] }) => {
  return (
    <div className="border-t border-dashed border-line pt-6">
      <Link to={href} className="flex w-fit items-center gap-2 text-base font-medium outline-none transition-[gap,color] duration-300 hover:gap-4 hover:text-brand focus-visible:gap-4 focus-visible:text-brand">
        {label} <HiOutlineArrowLongRight aria-hidden="true" className="size-4.5" />
      </Link>
    </div>
  );
};
