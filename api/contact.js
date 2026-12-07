import sendContactMessage from "../backend/sendContactMessage.js";

export default async function contactHandler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée.",
    });
  }

  const result = await sendContactMessage(req.body);
  return res.status(result.status).json(result.body);
}
