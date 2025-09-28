import postService from "../services/postService.js";

class PostController {
    async renderCreateForm(req, res) {
        res.render("postForm");
    }

    async renderEditForm(req, res) {
        try {
            const post = await postService.getPosts().then(posts => posts.find(p => p._id.toString() === req.params.id));
            if (!post) return res.status(404).send("Post no encontrado");
            res.render("editPost", { post });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async update(req, res) {
        try {
            const hashtags = req.body.hashtags ? req.body.hashtags.split(',').map(h => h.trim()) : [];
            const postData = { ...req.body, hashtags };
            const post = await postService.updatePost(req.params.id, postData);
            res.redirect("/posts");
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            await postService.deletePost(req.params.id);
            res.redirect("/posts");
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async create(req, res) {
        try {
            const { userId } = req.params;
            const post = await postService.createPost(userId, req.body);
            res.status(201).json(post);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            console.log(posts);
            res.render("posts", { posts }); // Renderiza la vista posts/index.ejs
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default new PostController();
