import Contact from "../models/Contact.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createContactController({ ContactModel = Contact } = {}) {
  return async function createContact(req, res, next) {
    try {
      const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
      const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
      const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
      if (name.length < 2 || name.length > 80 || !emailPattern.test(email) || email.length > 254 || message.length < 10 || message.length > 3000) {
        return res.status(400).json({ message: "Please provide a valid name, email, and message (10–3000 characters)." });
      }
      if (!ContactModel.db?.readyState) {
        return res.status(503).json({ message: "The contact form is temporarily unavailable. Please try again later." });
      }

      const saved = await ContactModel.create({ name, email, message });
      return res.status(201).json({
        id: saved.id,
        message: "Thanks for reaching out. Your message has been saved successfully."
      });
    } catch (error) {
      return next(error);
    }
  };
}

export const createContact = createContactController();
