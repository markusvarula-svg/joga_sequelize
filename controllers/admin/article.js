const Sequelize = require('sequelize');
const sequelize = new Sequelize('mysql://root:qwerty@localhost:3306/joga_mysql');

const models = require('../../models');

const createArticle = (req, res) => {

    let name = req.body.name;
    let slug = req.body.slug;
    let image = req.body.image;
    let body = req.body.body;

    const newArticle = models.Article.create({
        name: name,
        slug: slug,
        image: image,
        body: body,
        published: new Date().toISOString().slice(0, 19).replace('T', ' '),
    })
    .then(article => {
        console.log(article);
        return res.status(200).json({ message: 'New article is added' });
    })
    .catch(error => {
        return res.status(500).send(error.message);
    })
}

const updateArticle = async (req, res) => {
    const id = req.params.id;

    try {
        const article = await models.Article.findByPk(id);
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }

        if (req.method === 'GET') {
            const authors = await models.Author.findAll();
            return res.status(200).json({ article, authors });
        }

        if (req.method === 'POST') {
            await models.Article.update(
                {
                    name: req.body.name,
                    slug: req.body.slug,
                    image: req.body.image,
                    body: req.body.body,
                    author_id: req.body.author_id,
                },
                { where: { id: id } }
            );
            return res.status(200).json({ message: 'Article is updated' });
        }

        return res.status(405).json({ message: 'Method not allowed' });
    } catch (error) {
        return res.status(500).send(error.message);
    }
};

const deleteArticle = async (req, res) => {
    try {
        const article = await models.Article.findByPk(req.params.id);
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }

        await models.Article.destroy({ where: { id: req.params.id } });
        return res.status(200).json({ message: 'Article is deleted' });
    } catch (error) {
        return res.status(500).send(error.message);
    }
}

module.exports = {
    createArticle,
    updateArticle,
    deleteArticle
}