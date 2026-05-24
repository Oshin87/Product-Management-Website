import { useEffect, useState } from "react";
import { Button, Table } from "react-bootstrap";

function Delete() {
    
    let[product,setProduct] = useState([]);
    async function getProducts(li,sk) {
        let request = await fetch("https://dummyjson.com/products?limit="+li+"&skip="+sk);
        let response = await request.json();
        setProduct(response.products);
    }
    
    useEffect(()=>{
        getProducts(10,0);
    },[]);

    async function funDelete(x){

        console.log(x);
        let id = x.id;

        let request = await fetch("https://dummyjson.com/products/"+id,{
            method:"DELETE"
        });
        let response = await request.json();
        console.log(response);
    }

    return(
        <>
        <Table>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Image</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    product.map((x,i)=>{
                        return(
                            <tr key={i}>
                                <td>{x.id}</td>
                                <td>{x.title}</td>
                                <td>{x.description}</td>
                                <td>{x.price}</td>
                                <td><img src={x.images[0]} style={{width:"100px",height:"100px",objectFit:"cover"}} alt={x.title}/></td>
                                <td><Button onClick={()=>{funDelete(x)}}>Delete</Button></td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </Table>
        </>
    )
}
export default Delete;