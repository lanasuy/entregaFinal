import express from "express";
import handlebars from "express-handlebars";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";
import { connectMongo } from "./config/mongo.js";
import Product from "./models/Product.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8080;

// conectar MongoDB
connectMongo();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// archivos estáticos
app.use(express.static(path.join(__dirname, "../public")));

// routers
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/", viewsRouter);

// handlebars
app.engine("handlebars", handlebars.engine());
app.set("views", "./src/views");
app.set("view engine", "handlebars");

// home
app.get("/", async (req, res) => {

  const products = await Product.find().lean();

  res.render("home", { products });

});

// servidor HTTP
const httpServer = app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});

// socket.io
const io = new Server(httpServer);

app.set("io", io);

io.on("connection", async (socket) => {

  console.log("Nuevo cliente conectado:", socket.id);

  const products = await Product.find().lean();

  socket.emit("products", products);

  socket.on("addProduct", async (product) => {

    await Product.create(product);

    const updatedProducts = await Product.find().lean();

    io.emit("products", updatedProducts);

  });

  socket.on("deleteProduct", async (id) => {

    await Product.findByIdAndDelete(id);

    const updatedProducts = await Product.find().lean();

    io.emit("products", updatedProducts);

  });

});