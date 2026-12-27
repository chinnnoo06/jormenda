// Agrupa en una sola vuelta (en vez de un filter por cada elemento, que con cientos de trabajadores se multiplica).
export const groupBy = <T, K>(items: T[], keyOf: (item: T) => K) => {
    const groups = new Map<K, T[]>()
    for (const item of items) {
        const key = keyOf(item)
        const group = groups.get(key)
        if (group) group.push(item)
        else groups.set(key, [item])
    }
    return groups
}
