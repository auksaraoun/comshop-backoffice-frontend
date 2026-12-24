import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { SearchIcon } from "lucide-react"
import { useEffect, useRef } from "react"
import { useSearchParams } from "react-router-dom"
import { useDebouncedCallback } from "use-debounce"

export function SearchFilter() {
    const [params, setParams] = useSearchParams()
    const search = params.get('search') || ''

    const handleSearch = useDebouncedCallback((value: string) => {
        setParams({
            search: value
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