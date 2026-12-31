import { Input } from "./ui/input";

export function InputNumber() {
    return (
        <Input
            type="text"
            onChange={(e) => {
                console.log(e.currentTarget.value);
            }}
        />
    )
}