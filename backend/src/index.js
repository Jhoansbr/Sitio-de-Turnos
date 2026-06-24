import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API funcionando correctamente" });
});

// Acá vamos a ir agregando las rutas de cada módulo (auth, clientes, servicios, citas)
app.use("/api/auth", authRoutes);
// app.use("/api/clients", clientRoutes);
// app.use("/api/services", serviceRoutes);
// app.use("/api/appointments", appointmentRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});