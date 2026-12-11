import { Router } from "express";
import Contact from "../models/Contact.js";
import { createContactController } from "../controllers/contactController.js";

export function createContactRoutes({ ContactModel = Contact } = {}) {
  const router = Router();
  router.post("/", createContactController({ ContactModel }));
  return router;
}

export default createContactRoutes();
