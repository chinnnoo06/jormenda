import { Op, col, fn, where } from "sequelize"

// Escapa los comodines de LIKE / ILIKE (\ es el escape por defecto de PostgreSQL), para que «50%» se busque tal cual.
export const escapeLike = (value: string) => value.replace(/[\\%_]/g, (char) => `\\${char}`)

// "Contiene", sin distinguir mayúsculas ni acentos (extensión unaccent, se activa en connectDB).
// column = "Modelo.campo" o "alias.campo" de un include.
export const unaccentILike = (column: string, search: string) =>
    where(fn('unaccent', col(column)), { [Op.iLike]: fn('unaccent', `%${escapeLike(search)}%`) })
