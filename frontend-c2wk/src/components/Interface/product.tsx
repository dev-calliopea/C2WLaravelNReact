interface Product {
    id: number;
    name: string;
    description: string;
    photo: string;
    price: number;
    created_at: string | null;
    updated_at: string | null;
  }
  
  export default Product;