import express, {NextFunction,Request,Response} from 'express';
import { randomUUID } from "node:crypto";
import { CreateProductInput, Product, UpdateProductInput, validateCreateProductInput, validateUpdateProductInput } from "./product";
import {
  addProduct,
  deleteProduct,
  filterByPriceRange,
  getAllProducts,
  getProduct,
  getUniqueTags,
  isProductInStock,
  updateProduct,
  updateStock,
} from "./repository";

const app= express();
const PORT = Number(process.env.PORT) || 3000;
app.use(express.json());
app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "Malformed JSON body" });
  }
  return next(err);
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.get("/products",(_req:Request,res:Response)=>{
  const products = getAllProducts();

  res.status(200).json({data:products,count:products.length})
})


app.get("/products/:id",(req:Request,res:Response)=>{
  const id= req.params.id;
  if(typeof(id)!=="string"){
    return res.status(400).json({message:"Invalid Product id"})
  }
  const product =getProduct(id);

  if(!product){
    return res.status(404).json({message:"Product Not Found"})
  }

  return res.status(200).json(product)
});

app.post("/products",(req:Request,res:Response)=>{
  const result = validateCreateProductInput(req.body);
  if(!result.isValid){
    return res.status(400).json({
      error:result.errors,
    });
  }

  const body = req.body as CreateProductInput;
  const now = new Date();

  const newProduct:Product={
    id: randomUUID(),
    name: body.name.trim(),
    description: body.description?.trim(),
    price:body.price,
    stock: body.stock,
    createdAt: now,
    updatedAt: now
  };

  addProduct(newProduct);

  return res.status(201).json({
    data:newProduct,
  })
});

app.delete("/products/:id",(req:Request,res:Response)=>{
  const id = req.params.id;
  if(typeof id !=="string"){
    return res.status(400).json({
      message:"Invalid Product ID"
    })};

    const deleted = deleteProduct(id);

    if(!deleted){
      return res.status(404).json({
        message: "Product not found"
      });
    }

    return res.status(204).send();

  
})


app.patch("/products/:id",(req:Request,res:Response)=>{
  const id = req.params.id;
  if(typeof id !=="string"){
    return res.status(400).json({
      message:"Invalid Product ID"
    })
  }

  const result = validateUpdateProductInput(req.body);
  if(!result.isValid){
    return res.status(400).json({
      error:result.errors
    });
  }

  const body = req.body as UpdateProductInput;
  const updated = updateProduct(id,body)
  if(!updated){
    return res.status(404).json({
      message: "Product not found"
    })
  }
  return res.status(200).json({data:updated})
});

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