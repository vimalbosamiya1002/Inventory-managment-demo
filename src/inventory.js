class Inventory {
    constructor() {
     this.product = new Map();   
    }

    addproduct(id, name, price, quantity){
        if (!id || !name) {
            throw new console.error("Product Id and name are required");
            
        }

        if (this.product.has(id)) {
            throw new error("Product already exists"); 
        }

        if (!Number.isFinite(price) || price < 0) {
            throw new error("Invalid price");
        }

        if (!Number.isInteger(quantity) || quantity < 0) {
            throw new error("Invalid Quantity");

        }

        const product = {id, name,price,quantity};
        this.product.set(id,product);

        return { ...product };
    }

    getproduct(id) {
        const product = this.product.get(id);

        if(!product) {
            throw new error("Product not found")
        }

        return { ...product  };
    }

    updateStock(id,quantity) {
        if (!Number.isInteger(quantity) || quantity < 0){
            throw new error("Invalid qty")
        }

        const product = this.getproduct(id);
        product.quantity = quantity

        this.product.set(id,product);
        return { ...product };
    }

    removeProduct(id) {
        if (!this.product.has(id)){
            throw new error("Product not found")
        }

        return this.product.delete(id);
    }

    getAllProducts(){
        return Array.from(this.product.values(),product => ({ ...product }));
    }

    getLowStock(threshold = 5){
        return this.getAllProducts().filter(product => product.quantity <= threshold);
    }

    getTotalValue() {
        return this.getAllProducts().reduce(
            (total,product) =>
                total + product.price * product.quantity,0
        );
    }

}

if (typeof module !== "Undefined") {
    module.exports = Inventory
}
