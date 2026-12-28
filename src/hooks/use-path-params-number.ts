import { useParams } from "react-router";

export function usePathParamsNumber<K extends string>(
    names: readonly K[]
): Record<K, number> | null {
    const params = useParams()

    const result = {} as Record<K, number>

    for (const name of names) {

        const value = Number(params[name])

        if (!Number.isInteger(value) || value <= 0) {
            return null
        }
        result[name] = value
    }

    return result
}