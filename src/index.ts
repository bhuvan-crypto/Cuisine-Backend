import express from "express";
import itemRoutes from "./routes/Item";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import { errorHandler } from "./middleware/errorHandler";
import { logger } from "./middleware/logger";
import cors from "cors";
import { connectDB } from "./database/db";

const app = express();
const port = 3000;

connectDB();
app.use(logger);
app.use(express.json());
app.use("/items", itemRoutes);
app.use(cors());


const swaggerDocument = YAML.load("./docs/openapi.yaml");
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log(`Docs available at http://localhost:${port}/docs`);
});

