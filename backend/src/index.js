import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middlewares base
app.use(cors());
app.use(express.json());

// Ruta de prueba - para confirmar que el servidor está vivo
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API funcionando correctamente" });
});

// Acá vamos a ir agregando las rutas de cada módulo (auth, clientes, servicios, citas)
// app.use("/api/auth", authRoutes);
// app.use("/api/clients", clientRoutes);
// app.use("/api/services", serviceRoutes);
// app.use("/api/appointments", appointmentRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
