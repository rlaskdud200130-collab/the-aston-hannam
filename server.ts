import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Enable JSON and URL-encoded body parsing with plenty of capacity for base64 images
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // API Route: Get saved custom configuration
  app.get("/api/config", (req, res) => {
    try {
      const configPath = path.join(process.cwd(), "src", "custom_config.json");
      if (fs.existsSync(configPath)) {
        const data = fs.readFileSync(configPath, "utf-8");
        res.json(JSON.parse(data));
      } else {
        res.json({ galleryItems: null, premiumImages: null, heroImage: null, houseTypeImages: null, estateExteriorImage: null });
      }
    } catch (error) {
      console.error("Failed to read config:", error);
      res.status(500).json({ error: "Failed to read configuration" });
    }
  });

  // API Route: Save custom configuration
  app.post("/api/config", (req, res) => {
    try {
      const { galleryItems, premiumImages, heroImage, houseTypeImages, estateExteriorImage } = req.body;
      const configPath = path.join(process.cwd(), "src", "custom_config.json");
      
      const configData = {
        galleryItems: galleryItems || null,
        premiumImages: premiumImages || null,
        heroImage: heroImage || null,
        houseTypeImages: houseTypeImages || null,
        estateExteriorImage: estateExteriorImage || null
      };
      
      fs.writeFileSync(configPath, JSON.stringify(configData, null, 2), "utf-8");
      res.json({ success: true });
    } catch (error) {
      console.error("Failed to write config:", error);
      res.status(500).json({ error: "Failed to write configuration" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
