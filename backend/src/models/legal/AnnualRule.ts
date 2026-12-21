import { Table, Column, Model, DataType, AllowNull, Unique, Default } from 'sequelize-typescript'
import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize"

@Table({
    tableName: 'AnnualRule'
})

class AnnualRule extends Model<InferAttributes<AnnualRule>, InferCreationAttributes<AnnualRule>> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
        type: DataType.INTEGER
    })
    declare id: CreationOptional<number>

    @AllowNull(false)
    @Unique
    @Column({
        type: DataType.INTEGER
    })
    declare year: number

    // --- Límites semanales ---

    // Tope de horas ordinarias por semana (art. 59 y transitorio segundo): 48, 46, 44, 42, 40 h
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare weeklyOrdinaryMaxMinutes: number

    // Horas extra dobles por semana (art. 66 y transitorio cuarto): 9, 9, 10, 11, 12 h
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare weeklyDoubleOvertimeMaxMinutes: number

    // Horas extra triples permitidas por semana, después de las dobles (art. 68): 4 h.
    // Lo que pase de dobles + triples se sigue pagando triple, con aviso fuerte
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare weeklyTripleOvertimeMaxMinutes: number

    // Días con horas extra por semana (art. 66): 4. Cuentan dobles y triples
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare overtimeMaxDaysPerWeek: number

    // --- Límites diarios (el límite de ordinarias del día está en WorkdayType, según el tipo real) ---

    // Horas extra por día (art. 66): 4 h. Cuentan dobles y triples
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare dailyOvertimeMaxMinutes: number

    // Ordinarias + extra en un día (art. 68): 12 h
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare dailyTotalMaxMinutes: number

    // --- Tipo real de jornada (art. 60) ---

    // Franja nocturna: de 20:00 (1200) a 06:00 (360)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare nightStartMinute: number

    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare nightEndMinute: number

    // Minutos en la franja nocturna desde los que el día es nocturna (3.5 h = 210); de 1 a 209, mixta
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare nightWorkdayMinMinutes: number

    // --- Pago estimado ---

    // Extra doble: "cien por ciento más" (art. 66)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare doubleOvertimeMultiplier: number

    // Extra triple: "doscientos por ciento más" (art. 68)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare tripleOvertimeMultiplier: number

    // Prima dominical: 25 % del salario diario por domingo trabajado (art. 71)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare sundayPremiumPercent: number

    // Días de trabajo por cada día de descanso (art. 69): 6. Proporción del pago del descanso (art. 72)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare workdaysPerRestDay: number

    // Salarios diarios adicionales por trabajar el día de descanso (art. 73): 2
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare restDayWorkedExtraSalaries: number

    // --- Menores de edad (la edad se calcula con la fecha de cada día) ---

    // Mayoría de edad: debajo de 18, extra prohibida, domingo y después de las 22:00 son aviso (arts. 175, 176 y 178)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare adultAge: number

    // Debajo de esta edad (16) el límite diario es minorReducedDailyMaxMinutes (art. 177)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare minorReducedDayMaxAge: number

    // Límite diario de ordinarias para menores de 16 (art. 177): 6 h, el más bajo entre este y el del tipo real
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare minorReducedDailyMaxMinutes: number

    // Hora desde la que un menor no debe trabajar (arts. 175 y 176): 22:00 (1320)
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare minorNightStartMinute: number

    // Multiplicador de toda la extra de un menor de 18 (art. 178: "doscientos por ciento más"): 3
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare minorOvertimeMultiplier: number

    // Lactancia: minutos que se reduce la jornada si se acuerda en lugar de los dos reposos (art. 170, fr. IV): 60
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare lactationDailyReductionMinutes: number

    // Descanso que sigue contando como tiempo trabajado: si los descansos de una jornada suman esto o menos, la
    // jornada es continua y se pagan (art. 63 LFT; 2a./J. 84/2007; II.1o.T. J/42): 60. Más = discontinua, no cuentan.
    // El default solo sirve para agregar la columna a filas existentes: el valor real lo pone el seed
    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare paidBreakMaxMinutes: CreationOptional<number>

    // Tolerancia sobre `paidBreakMaxMinutes` (decisión de producto, no de la ley): unos minutos de más al marcar el
    // regreso no vuelven discontinua la jornada: 5 (hasta 65 min siguen contando). Mismo default que la anterior
    @AllowNull(false)
    @Default(0)
    @Column({
        type: DataType.INTEGER
    })
    declare paidBreakToleranceMinutes: CreationOptional<number>

    // --- Avisos (decisiones de producto, no cifras legales) ---

    // Días seguidos con minutos trabajados para el aviso "días seguidos sin descanso": 7
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare consecutiveWorkdaysAlert: number

    // Semanas seguidas trabajando su día de descanso para el aviso "descanso trabajado frecuente": 3
    @AllowNull(false)
    @Column({
        type: DataType.INTEGER
    })
    declare restDayWorkedWeeksAlert: number
}

export default AnnualRule;
