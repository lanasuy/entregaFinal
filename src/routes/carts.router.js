import { Router } from "express";
import Cart from "../models/Cart.js";

const router = Router();


// Crear carrito
router.post("/", async (req, res) => {
  try {

    const cart = await Cart.create({ products: [] });

    res.status(201).json(cart);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Obtener carrito con populate
router.get("/:cid", async (req, res) => {
  try {

    const cart = await Cart.findById(req.params.cid)
      .populate("products.product")
      .lean();

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    res.json(cart);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Agregar producto al carrito
router.post("/:cid/products/:pid", async (req, res) => {
  try {

    const cart = await Cart.findById(req.params.cid);

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const productIndex = cart.products.findIndex(
      p => p.product.toString() === req.params.pid
    );

    if (productIndex !== -1) {
      cart.products[productIndex].quantity += 1;
    } else {
      cart.products.push({
        product: req.params.pid,
        quantity: 1
      });
    }

    await cart.save();

    res.json(cart);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Eliminar producto del carrito
router.delete("/:cid/products/:pid", async (req, res) => {
  try {

    const cart = await Cart.findById(req.params.cid);

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    cart.products = cart.products.filter(
      p => p.product.toString() !== req.params.pid
    );

    await cart.save();

    res.json(cart);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// PUT actualizar TODOS los productos del carrito
router.put("/:cid", async (req, res) => {
  try {

    const { products } = req.body;

    const cart = await Cart.findByIdAndUpdate(
      req.params.cid,
      { products },
      { new: true }
    );

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    res.json(cart);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// PUT actualizar cantidad de un producto
router.put("/:cid/products/:pid", async (req, res) => {
  try {

    const { quantity } = req.body;

    const cart = await Cart.findById(req.params.cid);

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    const product = cart.products.find(
      p => p.product.toString() === req.params.pid
    );

    if (!product) {
      return res.status(404).json({ error: "Product not in cart" });
    }

    product.quantity = quantity;

    await cart.save();

    res.json(cart);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// vaciar carrito
router.delete("/:cid", async (req, res) => {
  try {

    const cart = await Cart.findById(req.params.cid);

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    cart.products = [];

    await cart.save();

    res.json({ message: "Cart emptied" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;