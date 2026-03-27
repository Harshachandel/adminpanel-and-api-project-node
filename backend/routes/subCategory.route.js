const { store, index, trash, update } = require("../controllers/subcategory.controller");
const router = require("express").Router();

router
  .route("/")
  .post(store)
  .get(index);

router
  .route("/:id")
  .put(update)      
  .delete(trash);

module.exports = router;
