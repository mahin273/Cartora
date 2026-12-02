export interface Product{
    readonly id: string,
    name: string,
    description?: string,
    price: number,
    stock: number,
    createdAt: Date,
    updatedAt: Date,
}


export interface CreateProductInput{
    name:string,
    description?:string,
    price:number,
    stock: number,
}

export function validateCreateProductInput(input:unknown):{
    isValid:boolean;
    errors:string[]}{
        const errors: string[]=[];
    if(!input || typeof input!== 'object' || Array.isArray(input)){

        return{isValid:false,errors:['Input Must be a valid json obj']}
    }

    const body = input as Record<string, unknown>

    if(typeof body.name!=='string'|| body.name.trim().length===0){
        errors.push('Productname must be string and cant be empty')
    }

    if(body.description !== undefined && typeof body.description!=='string'){
        errors.push('Description must be string')
    }

    if(typeof body.price!=='number' ||!Number.isInteger(body.price)|| body.price<1){
        errors.push('Price should be number and positive')
    }

    if(typeof body.stock!=="number" ||!Number.isInteger(body.stock) || body.stock<0){
        errors.push('Stock must be number and positive')
    }

    return{
        isValid:errors.length===0,
        errors
    }
}

export type UpdateProductInput = Partial<CreateProductInput>;

export function validateUpdateProductInput(input: unknown): {
  isValid: boolean;
  errors: string[];
} {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { isValid: false, errors: ["Input must be a valid JSON object"] };
  }

  const body = input as Record<string, unknown>;

  const hasUpdateField =
    body.name !== undefined ||
    body.description !== undefined ||
    body.price !== undefined ||
    body.stock !== undefined;

  if (!hasUpdateField) {
    return {
      isValid: false,
      errors: ["At least one field (name, description, price, stock) must be provided"],
    };
  }

  const errors: string[] = [];

  if (body.name !== undefined) {
    if (typeof body.name !== "string" || body.name.trim().length === 0) {
      errors.push("Product name must be a non-empty string");
    }
  }

  if (body.description !== undefined) {
    if(typeof body.description!=="string" || body.description.trim().length===0){
        errors.push("Description must be a non-empty string")
    }
  }

  if (body.price !== undefined) {
    if (
      typeof body.price !== "number" ||
      !Number.isInteger(body.price) ||
      body.price < 1
    ) {
      errors.push("Price must be a positive integer");
    }
  }

  if (body.stock !== undefined) {
    if(typeof body.stock !=="number"||
        !Number.isInteger(body.stock)||
        body.stock<0
    ){
        errors.push("Stock must be a positive integer")
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}