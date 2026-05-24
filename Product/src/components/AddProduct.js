function Addproduct() {
    
    async function funAdd(e){
        e.preventDefault();
        let product = new  FormData(e.target);

        let obj = {
            title:product.get("title"),
            description:product.get("desc"),
            brand:product.get("brand"),
            price:product.get("price")
        }
        console.log(obj);

        let request = await fetch("https://dummyjson.com/products/add",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify(obj)
        });
        let response = await request.json();
        console.log(response);
    }

    return(
        <>
        <h1>Add Product</h1>
        <form onSubmit={funAdd}>
            <label>Enter Title : </label>
            <input type="text" name="title" /><br/><br/>
            <label>Enter Description : </label>
            <input type="text" name="desc" /><br/><br/>
            <label>Enter Brand : </label>
            <input type="text" name="brand" /><br/><br/>
            <label>Enter Price : </label>
            <input type="text" name="price" /><br/><br/>
            <input type="submit" value="Add Product"/>
        </form>
        </>
    )
}
export default Addproduct;