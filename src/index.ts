import express, {Request,Response} from 'express'
import { Product, validateCreateProductInput } from "./product";
import {
  addProduct,
  deleteProduct,
  filterByPriceRange,
  getAllProducts,
  getProduct,
  getUniqueTags,
  isProductInStock,
  updateStock,
} from "./repository";

const app= express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.get("/products",(_req:Request,res:Response)=>{
  const products = getAllProducts();

  res.status(200).json({data:products,count:products.length})
})



const t1= validateCreateProductInput({
    name:'IPhone 18 pro max',
    price:4999,
    stock: 5
})

console.log("Test 1: ",t1);

const test2 = validateCreateProductInput({
  name: "   ",
  price: -10,
  stock: "twenty",
});
console.log("Test 2 (Invalid):", test2);

const now = new Date();
const p1: Product = {
  id: "prod-1",
  name: "Mechanical Keyboard",
  description: "Wireless tactile keyboard",
  price: 4500,
  stock: 10,
  createdAt: now,
  updatedAt: now,
};

const p2: Product = {
  id: "prod-2",
  name: "USB-C Cable",
  price: 1200,
  stock: 0,
  createdAt: now,
  updatedAt: now,
};

console.log("\n--- Repository Checks ---");
console.log("Add p1:", addProduct(p1).id);
console.log("Add p2:", addProduct(p2).id);
console.log("Get p1:", getProduct("prod-1")?.name);
console.log("Get missing:", getProduct("prod-999"));
console.log("p1 in stock?:", isProductInStock(p1));
console.log("p2 in stock?:", isProductInStock(p2));

const updated = updateStock("prod-1", 25);
console.log("Updated p1 stock:", updated?.stock);

try {
  updateStock("prod-1", -5);
} catch (error) {
  console.log("Invalid stock rejected:", (error as Error).message);
}

console.log(
  "Filter 1000..3000:",
  filterByPriceRange([p1, p2], 1000, 3000).map((p) => p.name)
);

console.log(
  "Unique tags:",
  getUniqueTags(["tech", "sale", "tech", "accessories", "sale"])
);

console.log("Delete p2:", deleteProduct("prod-2"));
console.log("Get p2 after delete:", getProduct("prod-2"));



app.listen(PORT, (error?: Error) => {
  if (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
  console.log(`Server running on http://localhost:${PORT}`);
});