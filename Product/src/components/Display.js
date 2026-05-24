import { useEffect, useState } from "react";
import { Button, Table } from 'react-bootstrap';
import { Link } from "react-router-dom";
import UpdateProduct from "./UpdateProduct";

function Display() {
    
    let[product,setProduct] = useState([]);
    async function getProducts(li,sk) {
        let request = await fetch("https://dummyjson.com/products?limit="+li+"&skip="+sk);
        let response = await request.json();
        setProduct(response.products);
    }

    useEffect(()=>{
        getProducts(10,0);
    },[]);

    useEffect(()=>{
        console.log(product);
    },[product]);

    let[row,setRow] = useState(null);
    let[rflag,setRflag] = useState(false);
    function funRow(x){
        setRow(x);
        setRflag(true);
    }

    function funDisplay(){
        setRow(null);
        setRflag(false);
    }
    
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
        {
            rflag ? ( <UpdateProduct data={row} res={funDisplay}/> ) : (
                <>
                    <Table striped bordered hover >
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
                                product.map((x)=>{
                                    return(
                                        <tr key={x.id}>
                                            <td>{x.id}</td>
                                            <td>{x.title}</td>
                                            <td>{x.description}</td>
                                            <td>{x.price}</td>
                                            <td><img src={x.images[0]} style={{width:"100px",height:"100px",objectFit:"cover"}} alt={x.title}/></td>
                                            <td><Button variant="warning" onClick={()=>{funRow(x)}}>Update</Button> / <Button variant="danger" onClick={()=>{funDelete(x)}}>Delete</Button></td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </Table>
                    <ul style={{display:"flex", listStyleType:"none", justifyContent:"space-around"}}>
                        <li><Link onClick={()=>{getProducts(10,0)}}>Page 1</Link></li>
                        <li><Link onClick={()=>{getProducts(10,10)}}>Page 2</Link></li>
                        <li><Link onClick={()=>{getProducts(10,20)}}>Page 3</Link></li>
                        <li><Link onClick={()=>{getProducts(10,30)}}>Page 4</Link></li>
                    </ul>
                </>
            )
        }
        </>
    )
}
export default Display;