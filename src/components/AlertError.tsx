import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircleIcon } from 'lucide-react'

export function AlertError({ errors }: { errors: Record<string, string[]> }) {
    return (
        Object.entries(errors).map(([fieldName, messages], index) => (

            <Alert key={`alertErrors.${index}`} variant="destructive" className="max-w-sm mx-auto text-left bg-transparent border-red-400">
                <AlertCircleIcon />
                <AlertTitle >{fieldName}</AlertTitle>
                <AlertDescription>
                    <ul className="list-disc" >
                        {messages.map((message: string, indexMessage) => <li key={`alertErrors.${index}.messages.${indexMessage}`} >{message}</li>)}
                    </ul>
                </AlertDescription>
            </Alert>

        ))
    )
}