export const prodProm = async ( id = "" ) => {
    const res = await fetch(`https://dummyjson.com/products/${id}`, { cache : "force-cache", next: { tags: ["products"] } });
    return res.json();
}