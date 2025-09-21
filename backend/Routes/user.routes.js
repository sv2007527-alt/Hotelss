import express from 'express';

const router = express.Router();

router.get("/register", (req, res) => res.json({ message: "registers" }));
router.get("/login", (req, res) => res.json({ message: "login" }));
router.get("/profile", (req, res) => res.json({ message: "registers" }));
router.get("/:id", (req, res) => res.json({ message: "registers" }));
router.get("/:id", (req, res) => res.json({ message: "registers" }));

export default router;