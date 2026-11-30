import { Product,UpdateProductInput } from "./product";

export const productStore= new Map<string,Product>();

export function addProduct(product:Product):Product{
    productStore.set(product.id,product);
    return product;
}

export function getProduct(id:string):Product | undefined{
    return productStore.get(id)
}

export function deleteProduct(id:string):boolean{
    return productStore.delete(id)
}

export function findById(products:Product[],id:string): Product | undefined{
    return products.find((product)=>product.id==id);
}

export function filterByPriceRange(products:Product[],minPrice?:number,maxPrice?:number):Product[]{
    const min = minPrice?? 0
    const max = maxPrice ?? Infinity
    
    return products.filter(
        (product)=> product.price>=min && product.price<=max
    );
}

export function isProductInStock(product: Product): boolean{
    return product.stock > 0;
}

export function updateStock(id: string, newStock: number): Product | undefined {
  if (!Number.isInteger(newStock) || newStock < 0) {
    throw new Error("Stock must be a non-negative integer");
  }

  const product = getProduct(id);
  if (!product) {
    return undefined;
  }

  const updatedProduct: Product = {
    ...product,
    stock: newStock,
    updatedAt: new Date(),
  };

  productStore.set(id, updatedProduct);
  return updatedProduct;
}

export function getUniqueTags(allTags: string[]): string[] {
  return [...new Set(allTags)];
}

export function getAllProducts():Product[]{
    return[...productStore.values()];
}

export function updateProduct(id:string,updates:UpdateProductInput):Product | undefined{
    const existing = getProduct(id);

    if(!existing){
        return undefined
    }

    const updatedProduct: Product={
        ...existing,
        name:updates.name!==undefined? updates.name.trim():existing.name,
        description:updates.description!==undefined? updates.description.trim():existing.description,
        price: updates.price?? existing.price,
        stock:updates.stock?? existing.stock,
        updatedAt: new Date()
    }

    productStore.set(id,updatedProduct);
    return updatedProduct;
}