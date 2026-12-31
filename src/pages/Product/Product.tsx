import { SearchFilter } from "@/components/SearchFilter";
import { Button } from "@/components/ui/button";
import { IconPlus } from "@tabler/icons-react";
import { Link } from "react-router-dom";

export function Product() {
    return (
        <div className="container mx-auto">

            <h2 className="font-bold text-2xl mb-5 px-2" >รายการ Product</h2>

            <div className="flex mb-10 md:mb-5 justify-between flex-wrap gap-y-8" >
                <Button
                    asChild
                    size="sm"
                    className="cursor-pointer px-1 min-w-[70.1px]"
                >
                    <Link to={`/products/create`} >
                        <IconPlus />
                        Product
                    </Link>
                </Button>

                <div className="w-full md:max-w-58" >
                    <SearchFilter />
                </div>
            </div>

        </div>
    )
} 