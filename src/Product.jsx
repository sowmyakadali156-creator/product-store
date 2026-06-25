import { useEffect,useState } from "react"

function Product(){
    const[products,setProducts]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(res=>res.json())
        .then(data=>{
            setProducts(data.products)
        });
    },[]);
    return(
        <>
        {
            products.map((product)=>(
                <h1 key={product.id}>
                    {product.title}
                </h1>
            ))
        }
        </>
    )
}
export default Product;