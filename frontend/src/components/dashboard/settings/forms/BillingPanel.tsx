import { Check } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineCheck } from 'react-icons/hi2';
import { PLANS } from '@/utils/data/catalogs';
import { PLAN, SERVICE_PERIODS } from '@/utils/data/company';
import { cn } from '@/utils/cn';
import { Badge } from '../../ui/data-display/Badge';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { LinkButton } from '../../ui/buttons/LinkButton';
import { Table } from '../../ui/table/Table';
import { TableBody } from '../../ui/table/TableBody';
import { TableCell } from '../../ui/table/TableCell';
import { TableHeader } from '../../ui/table/TableHeader';
import { TableHeaderCell } from '../../ui/table/TableHeaderCell';
import { TableRow } from '../../ui/table/TableRow';

const FEATURES = ['Marcas desde el celular', 'Corte semanal y bitácora', 'Avisos de la Ley Federal del Trabajo'];

// Plan (BillingPanel de la referencia): planes, uso actual e historial de periodos.
export const BillingPanel = () => {
  const currentIndex = PLANS.findIndex((plan) => plan.name === PLAN.name);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {PLANS.map((plan, index) => {
          const active = plan.name === PLAN.name;
          return (
            <div key={plan.name} className={cn('flex flex-col rounded-lg border p-4', active && 'border-primary ring-1 ring-primary')}>
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{plan.name}</h4>
                {active && <Badge tone="primary">Tu plan</Badge>}
              </div>
              <p className="cifra mt-2 text-2xl font-bold">
                {plan.price}
                <span className="text-sm font-normal text-muted-foreground">/mes</span>
              </p>
              <ul className="my-4 flex-1 space-y-1.5 text-sm">
                {[`Hasta ${plan.workers} trabajadores`, ...FEATURES].map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>
              {active ? (
                <ActionButton variant="outline" width="full" disabled>
                  <HiOutlineCheck aria-hidden />
                  Plan actual
                </ActionButton>
              ) : (
                <LinkButton href="https://wa.me/" variant={index > currentIndex ? 'primary' : 'outline'} width="full">
                  <FaWhatsapp aria-hidden />
                  {index > currentIndex ? `Subir a ${plan.name}` : `Cambiar a ${plan.name}`}
                </LinkButton>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-sm text-muted-foreground">
        Tienes {PLAN.activeWorkers} de {PLAN.workerLimit} trabajadores activos. Tu servicio está pagado hasta el {PLAN.expiresAt}; los cambios de plan y las renovaciones se hacen por WhatsApp. Precios en pesos al mes, más IVA si requieres factura.
      </p>

      <div>
        <h4 className="mb-2 font-medium">Periodos de servicio</h4>
        <div className="overflow-hidden rounded-xl border border-line">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Periodo</TableHeaderCell>
                <TableHeaderCell>Plan</TableHeaderCell>
                <TableHeaderCell className="hidden sm:table-cell">Movimiento</TableHeaderCell>
                <TableHeaderCell align="right">Monto</TableHeaderCell>
                <TableHeaderCell className="w-24">Estado</TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SERVICE_PERIODS.map((period) => (
                <TableRow key={period.id}>
                  <TableCell>{period.start} – {period.end}</TableCell>
                  <TableCell>{period.plan}</TableCell>
                  <TableCell className="hidden sm:table-cell">{period.kind} · {period.months} {period.months === 1 ? 'mes' : 'meses'}</TableCell>
                  <TableCell align="right">{period.amount}</TableCell>
                  <TableCell>
                    <Badge tone={period.status === 'Vigente' ? 'active' : 'muted'}>{period.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};
