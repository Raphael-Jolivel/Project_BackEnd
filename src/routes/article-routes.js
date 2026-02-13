const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken'); // Import pour la génération du token
const ArticleService = require('../services/article-service');
const auth = require('../middlewares/auth-middleware'); // Import du middleware de sécurité


router.post("/login", (req, res) => {
    const { email, password } = req.body;

    // Logique de vérification simplifiée pour le TP
    if (email === "admin@test.com" && password === "password123") {
        // On signe le token avec le secret défini dans le .env
        const token = jwt.sign(
            { email: email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        return res.json({ token: token });
    }

    return res.status(401).json({ message: "Identifiants invalides" });
});


// Récupérer tous les articles
router.get("/articles", async (req, res) => {
    const serviceResponse = await ArticleService.getAll();
    return res.json(serviceResponse);
});

// Récupérer un article par son UID
router.get("/articles/:uid", async (req, res) => {
    const serviceResponse = await ArticleService.getOneById(req.params.uid);
    return res.json(serviceResponse);
});

// Créer un article
router.post("/articles", auth, async (req, res) => {
    const serviceResponse = await ArticleService.createArticle(req.body);
    return res.json(serviceResponse);
});

// Mettre à jour un article
router.put("/articles/:uid", auth, async (req, res) => {
    const serviceResponse = await ArticleService.updateArticle(req.params.uid, req.body);
    return res.json(serviceResponse);
});

// Supprimer un article
router.delete("/articles/:uid", auth, async (req, res) => {
    const serviceResponse = await ArticleService.deleteArticle(req.params.uid);
    return res.json(serviceResponse);
});

module.exports = router;