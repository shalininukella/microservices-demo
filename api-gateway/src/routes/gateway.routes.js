import express from 'express';
import { getUser } from '../services/user.service.js';
import { getProducts } from '../services/product.service.js';

const router = express.Router();

// Axios returns an object like:

// {
//   data: { id: 1, name: "Shalini", role: "developer" },
//   status: 200,
//   statusText: "OK",
//   headers: {...},
//   config: {...}
// }

router.get("/users/:id", async (req, res) => {
    const response = await getUser(req.params.id);
    res.json(response.data)
});

router.get("/products", async (req, res) => {
    const response = await getProducts();
    res.json(response.data);
});

export default router;