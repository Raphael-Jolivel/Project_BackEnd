// Mock manuel de uuid pour éviter l'erreur d'import
jest.mock('uuid', () => ({
    v4: () => '1234-test-uuid'
}));

process.env.BDD_MODE = "mock";
const ArticleService = require('../src/services/article-service');

describe('Tests Unitaires - ArticleService', () => {

    test('getAll doit retourner la liste initiale du Mock', async () => {
        const response = await ArticleService.getAll();

        expect(response.code).toBe("200");
        expect(Array.isArray(response.data)).toBe(true);
        expect(response.data.length).toBeGreaterThanOrEqual(2); // Car ton mock a 2 articles au début
    });

    test('createArticle doit ajouter un nouvel article', async () => {
        const newArticleData = {
            title: "Article de Test Jest",
            content: "Contenu de test",
            author: "Jest"
        };

        const response = await ArticleService.createArticle(newArticleData);

        expect(response.code).toBe("200");
        expect(response.data.title).toBe(newArticleData.title);
        expect(response.data).toHaveProperty('uid'); // Vérifie que l'UID a bien été généré par uuidv4()
    });

    test('getOneById doit retourner 404 si l\'article n\'existe pas', async () => {
        const response = await ArticleService.getOneById("uid-inexistant");

        expect(response.code).toBe("404");
        expect(response.data).toBeNull();
    });
});