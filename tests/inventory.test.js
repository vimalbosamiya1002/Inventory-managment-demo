const Inventory = require("../src/inventory");

describe("Inventory Management System", () => {
    let inventory;

    beforeEach(() => {
        inventory = new Inventory();
    });

    test("adds a new product", ()=> {
        const product = inventory.addproduct(
            "P001", "laptop" , 1000, 10
        );
        expect(product.name).toBe("Laptop");
        expect(product.quantity).toBe(10);

    });
});