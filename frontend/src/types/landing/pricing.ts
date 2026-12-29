export type TBilling = 'mensual' | 'anual';

export type TPlanId = 'equipo' | 'empresa' | 'corporativo';

/** Lo que viaja en la URL hacia la prueba: nunca datos de la empresa. */
export type TOrder = { people: number; billing: TBilling; founder: boolean };
