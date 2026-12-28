import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { SearchIcon } from "lucide-react"
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs"
import { useEffect, useRef } from "react"
import { useDebouncedCallback } from "use-debounce"

export function SearchFilter() {
    const [params, setParams] = useQueryStates(
        {
            page: parseAsInteger,
            search: parseAsString,
            sortBy: parseAsString,
            sortOrder: parseAsString
        },
        { history: 'push' }
    )

    const search = params.search || ''

    const handleSearch = useDebouncedCallback((value: string) => {
        setParams({
            search: value || null,
            page: null,
            sortBy: null,
            sortOrder: null
        })
    }, 500)

    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (inputRef.current) inputRef.current.value = search
    }, [search])

    return (
        <InputGroup>
            <InputGroupInput
                onChange={(e) => handleSearch(e.target.value)}
                defaultValue={search}
                placeholder="Search..."
                ref={inputRef}
            />
            <InputGroupAddon align="inline-end">
                <SearchIcon />
            </InputGroupAddon>
        </InputGroup>
    )
}