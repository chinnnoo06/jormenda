import type { IconType } from 'react-icons';
import {
  LuAlarmClock, LuBadgeCheck, LuBuilding2, LuCalendarClock, LuCircleHelp, LuFileText, LuHandshake, LuHouse, LuListChecks,
  LuPencil, LuReceipt, LuRoute, LuScale, LuSmartphone, LuStore, LuTruck, LuUsers, LuWarehouse,
} from 'react-icons/lu';
import type { TNavIcon } from '@/types/landing/navigation';

const ICONS: Record<TNavIcon, IconType> = {
  route: LuRoute, handshake: LuHandshake, pencil: LuPencil, list: LuListChecks, file: LuFileText, help: LuCircleHelp,
  truck: LuTruck, building: LuBuilding2, store: LuStore, home: LuHouse, calendar: LuCalendarClock, clock: LuAlarmClock,
  scale: LuScale, receipt: LuReceipt, phone: LuSmartphone, users: LuUsers, badge: LuBadgeCheck, warehouse: LuWarehouse,
};

export function NavIcon({ name }: { name: TNavIcon }) {
  const Icon = ICONS[name];
  return <Icon aria-hidden="true" className="size-full" strokeWidth={1.6} />;
}
