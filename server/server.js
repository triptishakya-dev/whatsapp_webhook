import express from "express";


const app = express()


app.get("/api/test", (req, res) => {
   res.json({ status: "ok", message: "Test API working ✅" });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
