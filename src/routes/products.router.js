import { Router } from "express";
import Product from "../models/Product.js";

const router = Router();


// GET PRODUCTS CON PAGINACIÓN, FILTRO Y SORT
router.get("/", async (req, res) => {
  try {

    let { limit = 10, page = 1, sort, query } = req.query;

    limit = parseInt(limit);
    page = parseInt(page);

    const filter = {};

    // filtro por categoria o status
    if (query) {
      if (query === "true" || query === "false") {
        filter.status = query === "true";
      } else {
        filter.category = query;
      }
    }

    const options = {
      page,
      limit
    };

    if (sort) {
      options.sort = { price: sort === "asc" ? 1 : -1 };
    }

    const result = await Product.paginate(filter, options);

    res.json({
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage ? `/api/products?page=${result.prevPage}` : null,
      nextLink: result.hasNextPage ? `/api/products?page=${result.nextPage}` : null
    });

  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});


// GET PRODUCT BY ID
router.get("/:pid", async (req, res) => {

  try {

    const product = await Product.findById(req.params.pid);

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// CREATE PRODUCT
router.post("/", async (req, res) => {
  try {

    const { title, price, code } = req.body;

    if (!title || !price || !code) {
      return res.status(400).json({
        error: "Faltan campos requeridos"
      });
    }

    const existing = await Product.findOne({ code });

    if (existing) {
      return res.status(400).json({
        error: "El código del producto ya existe"
      });
    }

    const product = await Product.create(req.body);

    res.status(201).json(product);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// UPDATE PRODUCT
router.put("/:pid", async (req, res) => {

  try {

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.pid,
      req.body,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(updatedProduct);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// DELETE PRODUCT
router.delete("/:pid", async (req, res) => {

  try {

    await Product.findByIdAndDelete(req.params.pid);

    res.json({ message: "Producto eliminado" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;