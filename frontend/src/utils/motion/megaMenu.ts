/** El panel del menú se despliega hacia abajo y se desvanece al cerrar. */
export const MEGA_PANEL = {
  initial: { clipPath: 'inset(0 0 100% 0)', opacity: 1 },
  animate: { clipPath: 'inset(0 0 0% 0)', opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
} as const;

export const MEGA_CONTENT = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.28, delay: 0.08 },
} as const;
