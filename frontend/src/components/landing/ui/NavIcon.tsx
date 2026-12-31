import type { ElementType } from 'react';
import {
  HiOutlineBuildingOffice2, HiOutlineBuildingStorefront, HiOutlineCalendarDays, HiOutlineCheckBadge, HiOutlineClipboardDocumentList,
  HiOutlineClock, HiOutlineDevicePhoneMobile, HiOutlineDocumentText, HiOutlineHome, HiOutlineMap, HiOutlinePencilSquare,
  HiOutlineQuestionMarkCircle, HiOutlineReceiptPercent, HiOutlineScale, HiOutlineTruck, HiOutlineUsers, HiOutlineWrenchScrewdriver,
} from 'react-icons/hi2';
import { LuHandshake } from 'react-icons/lu';
import type { TNavIcon } from '@/types/landing/navigation';

// Heroicons; el apretón de manos no existe ahí y sale de Lucide con el mismo grosor.
const ICONS: Record<TNavIcon, ElementType> = {
  route: HiOutlineMap, handshake: LuHandshake, pencil: HiOutlinePencilSquare, list: HiOutlineClipboardDocumentList,
  file: HiOutlineDocumentText, help: HiOutlineQuestionMarkCircle, truck: HiOutlineTruck, building: HiOutlineBuildingOffice2,
  store: HiOutlineBuildingStorefront, home: HiOutlineHome, calendar: HiOutlineCalendarDays, clock: HiOutlineClock,
  scale: HiOutlineScale, receipt: HiOutlineReceiptPercent, phone: HiOutlineDevicePhoneMobile, users: HiOutlineUsers,
  badge: HiOutlineCheckBadge, tools: HiOutlineWrenchScrewdriver,
};

export const NavIcon = ({ name, className }: { name: TNavIcon; className?: string }) => {
  const Icon = ICONS[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.5} />;
};
