import { Card } from "@heroui/react";
import Link from "next/link";

const Product = ({ product, children }) => {
  const {
    id,
    title,
    description,
    category: cat,
    price,
    discountPercentage: discPer,
    rating,
    stock,
    tags,
  } = product ?? {};
  return (
    <Card className="flex flex-col items-center flex-1 h-full max-w-[25vw]">
      <Card.Header className="m-5">
        <h3>{title}</h3>
      </Card.Header>
      <Card.Content className="m-5">
        <p>{description}</p>
        <p>Category: {cat}</p>
        <p>Price: ${price.toFixed(2)}</p>
        <p>Discount: {discPer}%</p>
        <p>Rating: {rating}</p>
        <p>Stock: {stock}</p>
      </Card.Content>
      {children}
    </Card>
  );
};

export default Product;
