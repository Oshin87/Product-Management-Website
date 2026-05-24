function UpdateProduct(prams){

    let obj = prams.data;
    
    async function funSubmit(e){
        e.preventDefault();
        let fd = new FormData(e.target);
        let d = {
            id:obj.id,
            title:fd.get("title"),
            brand:fd.get("brand"),
            price:fd.get("price"),
            rating:fd.get("rating")
        };
        console.log(d);

        let request = await fetch("https://dummyjson.com/products/"+obj.id,{
            method:"PUT",
            headers:{"Content-Type":"application/json"},
            body: JSON.stringify(d)
        });
        let response = await request.json();
        console.log(response);
        prams.res();
    }

    return(
        <>
        <h1>Update Product</h1>
        <form onSubmit={funSubmit}>
            <label>Id :  </label>
            <input type="text" name="id" value={obj.id} readOnly/><br/><br/>
            <label>Title :  </label>
            <input type="text" name="title" value={obj.title} readOnly/><br/><br/>
            <label>Brand :  </label>
            <input type="text" name="brand" defaultValue={obj.brand}/><br/><br/>
            <label>Price :  </label>
            <input type="text" name="price" defaultValue={obj.price}/><br/><br/>
            <label>Rating :  </label>
            <input type="text" name="rating" defaultValue={obj.rating}/><br/><br/>
            <button type="submit">Update Product</button>
        </form>
        </>
    )
}
export default UpdateProduct;