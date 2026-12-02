import express, { NextFunction, Request, Response } from "express";
import { randomUUID } from "node:crypto";
import { addProduct, deleteProduct, getAllProducts,getProduct, updateProduct } from "./repository";
import { CreateProductInput, Product, UpdateProductInput, validateCreateProductInput, validateUpdateProductInput } from "./product";



const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/health",(_req:Request,res:Response)=>{
  return res.status(200).json({
    status:"OK"
  })
});

app.get("/products",(_req:Request,res:Response)=>{
  const products = getAllProducts();
  return res.status(200).json({
    data:products,
    count:products.length
  })
});

app.get("/products/:id",(req:Request,res:Response)=>{
  const id= req.params.id;
  if(typeof id !=="string"){
    return res.status(400).json({
      error:"Invalid Product id"
    })
  }
  const product = getProduct(id);

  if(!product){
    return res.status(404).json({
      error:"Product not Found"
    })
  }

  res.status(200).json({
    data:product
  })
})


app.post("/products",(req:Request,res:Response)=>{
  const result = validateCreateProductInput(req.body);
  if(!result.isValid){
    return res.status(400).json({
      error:result.errors
    })
  }

  const body = req.body as CreateProductInput;
  const now = new Date();

  const newProduct:Product={
    id:randomUUID(),
    name:body.name.trim(),
    description:body.description?.trim(),
    price:body.price,
    stock:body.stock,
    createdAt:now,
    updatedAt:now,
  }

  addProduct(newProduct);

  return res.status(201).json({
    data:newProduct
  })

});

app.patch("/products/:id",(req:Request,res:Response)=>{
  const id = req.params.id;
  if(typeof id !=="string"){
    return res.status(400).json({
      error:"Invalid Product ID"
    })
  }
  const result =validateUpdateProductInput(req.body);
  if(!result.isValid){
    return res.status(400).json({
      error:result.errors
    })
  }
  const body = req.body as UpdateProductInput;
  const updated= updateProduct(id,body);
  if(!updated){
    return res.status(404).json({
      error:"Product not found"
    })
  }

  return res.status(200).json({
    data:updated
  })

});

app.delete("/products/:id",(req:Request,res:Response)=>{
  const id = req.params.id;
  if(typeof id !=="string"){
    return res.status(400).json({
      error: "Invalid Product ID"
    })
  }

  const deleted = deleteProduct(id);
  if(!deleted){
    return res.status(404).json({
      error:"Product not found"
    })
  }

  return res.status(204).send();
})

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "Malformed JSON body" });
  }
  console.error("Unhandled server error:", err.message);
  return res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT,(error?:Error)=>{
  if(error){
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
  console.log(`Server running on PORT:${PORT}`);
})