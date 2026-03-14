import { Router } from "express";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";

const router = Router();


// Vista de productos con paginación
router.get("/products", async (req, res) => {

  let { limit = 10, page = 1, sort, query } = req.query;

  limit = parseInt(limit);
  page = parseInt(page);

  const filter = {};

  if (query) {
    if (query === "true" || query === "false") {
      filter.status = query === "true";
    } else {
      filter.category = query;
    }
  }

  const options = {
    page,
    limit,
    lean: true
  };

  if (sort) {
    options.sort = { price: sort === "asc" ? 1 : -1 };
  }

  const result = await Product.paginate(filter, options);

  res.render("products", {
    products: result.docs,
    page: result.page,
    totalPages: result.totalPages,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevPage: result.prevPage,
    nextPage: result.nextPage
  });
});


// Vista detalle de producto
router.get("/products/:pid", async (req, res) => {

  const product = await Product.findById(req.params.pid).lean();

  if (!product) {
    return res.status(404).send("Producto no encontrado");
  }

  res.render("productDetail", { product });

});


// Vista de carrito
router.get("/carts/:cid", async (req, res) => {

  const cart = await Cart.findById(req.params.cid)
    .populate("products.product")
    .lean();

  if (!cart) {
    return res.status(404).send("Carrito no encontrado");
  }

  res.render("cart", { cart });

});


export default router;