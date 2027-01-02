// Los textos fijos de la prueba, que van en el header y en los botones de cada página. Las cifras de precios y de la prueba que
// se muestran en las secciones salen del catálogo del backend (`GET /catalog/pricing`); si cambian allá, se cambian aquí también.
export const TRIAL = { days: 15, readOnlyDays: 30 };

export const TRIAL_CTA = `Probar ${TRIAL.days} días gratis`;

// «Probar» lleva al registro público del panel.
export const TRIAL_HREF = '/registro';
