
import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

// Listar todos los posts
router.get("/", postController.getAll);

// Formulario para crear un nuevo post
router.get("/create", postController.renderCreateForm);
// Crear un nuevo post
router.post("/create", postController.create);

// Formulario para editar un post
router.get("/:id/edit", postController.renderEditForm);
// Editar un post
router.post("/:id/edit", postController.update);

// Eliminar un post
router.post("/:id/delete", postController.delete);

export default router;
