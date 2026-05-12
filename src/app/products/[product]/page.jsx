import Product from "@/components/Product";
import { prodProm } from "@/lib/ProductPromise";

const page = async ({params}) => {
    const item = await params;
    const product = await prodProm(parseInt(item.product));
    console.log(product);
    return (
        <div className="flex flex-col items-center">
            <h2 className="text-center text-7xl m-10">{product.title}</h2>
            <Product product={product} />
        </div>
    );
};

export default page;