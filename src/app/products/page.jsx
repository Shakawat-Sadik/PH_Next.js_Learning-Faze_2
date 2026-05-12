import { CreateTask } from "@/components/CreateTask";
import Product from "@/components/Product";
import { createTaskAction } from "@/lib/actions";
import { prodProm } from "@/lib/ProductPromise";
import { Card } from "@heroui/react";
import Link from "next/link";

const ProductsPage = async () => {
  const { products } = await prodProm();

  return (
    <div className="flex flex-col items-center justify-center flex-1 h-full w-full">
      <h2 className="text-center text-7xl m-10">Products Page</h2>
      <div className="grid grid-cols-3 gap-5 space-y-5 pb-10">
        {
            products.map((product) => (
            <Product key={product.id} product={product}>
                <Card.Footer>
                <Link href={`/products/${product.id}`}>
                    <span className="bg-primary text-primary-foreground px-3 py-2 rounded-2xl">
                    View Details
                    </span>
                </Link>
                </Card.Footer>
            </Product>
            ))
        }
        <CreateTask createTaskAction={createTaskAction}/>
      </div>
    </div>
  );
};

export default ProductsPage;
