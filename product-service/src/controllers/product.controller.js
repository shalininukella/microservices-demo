export const getProducts = (req, res) => {
    res.json([
        { id: 101, name: "Laptop" },
        { id: 102, name: "Phone" },
    ]);
};