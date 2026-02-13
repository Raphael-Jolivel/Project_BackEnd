const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // On récupère le token dans le header "Authorization"
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format "Bearer TOKEN"

    if (!token) {
        return res.status(401).json({ message: "Accès refusé : aucun token fourni" });
    }

    try {
        // Vérification du token avec notre secret
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified; // On stocke les infos de l'utilisateur dans la requête
        next(); // On autorise le passage à la route suivante
    } catch (err) {
        res.status(403).json({ message: "Token invalide ou expiré" });
    }
};