const recipientPhoneNumber = "2290161614747";

async function sendContactMessage(payload) {
    const {
        WHATSAPP_ACCESS_TOKEN: accessToken,
        WHATSAPP_PHONE_NUMBER_ID: phoneNumberId,
        WHATSAPP_API_VERSION: apiVersion,
        WHATSAPP_TEMPLATE_NAME: templateName,
        WHATSAPP_TEMPLATE_LANGUAGE: templateLanguage,
    } = process.env;

    if (!accessToken || !phoneNumberId || !apiVersion || !templateName || !templateLanguage) {
        console.error("WhatsApp Cloud API configuration is incomplete.");
        return {
            status: 503,
            body: {
                success: false,
                message: "L’envoi WhatsApp n’est pas encore configuré. Veuillez réessayer ultérieurement.",
            },
        };
    }

    const fields = ["lastName", "firstName", "email", "topic", "message"];
    for (const field of fields) {
        if (typeof payload?.[field] !== "string" || !payload[field].trim()) {
            return {
                status: 400,
                body: {
                    success: false,
                    message: "Veuillez remplir tous les champs obligatoires du formulaire.",
                },
            };
        }
    }

    const contact = {
        lastName: payload.lastName.trim(),
        firstName: payload.firstName.trim(),
        email: payload.email.trim(),
        phone: typeof payload.phone === "string" ? payload.phone.trim() : "",
        organization: typeof payload.organization === "string" ? payload.organization.trim() : "",
        topic: payload.topic.trim(),
        message: payload.message.trim(),
    };

    if (
        contact.lastName.length > 100 ||
        contact.firstName.length > 100 ||
        contact.email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) ||
        contact.phone.length > 50 ||
        contact.organization.length > 150 ||
        contact.topic.length > 150 ||
        contact.message.length < 10
    ) {
        return {
            status: 400,
            body: {
                success: false,
                message: "Vérifiez les champs du formulaire et réessayez.",
            },
        };
    }

    const templateParameter = [
        `Nom : ${contact.lastName}`,
        `Prénom : ${contact.firstName}`,
        `E-mail : ${contact.email}`,
        `Téléphone : ${contact.phone || "Non renseigné"}`,
        `Organisation : ${contact.organization || "Non renseignée"}`,
        `Domaine concerné : ${contact.topic}`,
        "",
        "Message :",
        contact.message,
    ].join("\n");

    if (templateParameter.length > 1024) {
        return {
            status: 400,
            body: {
                success: false,
                message: "Votre message est trop long. Réduisez son contenu puis réessayez.",
            },
        };
    }

    let response;
    try {
        response = await fetch(
            `https://graph.facebook.com/${encodeURIComponent(apiVersion)}/${encodeURIComponent(phoneNumberId)}/messages`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    messaging_product: "whatsapp",
                    to: recipientPhoneNumber,
                    type: "template",
                    template: {
                        name: templateName,
                        language: { code: templateLanguage },
                        components: [{
                            type: "body",
                            parameters: [{ type: "text", text: templateParameter }],
                        }],
                    },
                }),
            },
        );
    } catch (error) {
        console.error("WhatsApp Cloud API request failed:", error);
        return {
            status: 502,
            body: {
                success: false,
                message: "Le service WhatsApp est momentanément inaccessible. Veuillez réessayer.",
            },
        };
    }

    let result;
    try {
        result = await response.json();
    } catch {
        result = null;
    }

    if (!response.ok || typeof result?.messages?.[0]?.id !== "string") {
        console.error("WhatsApp Cloud API did not accept the message:", result?.error || response.status);
        return {
            status: 502,
            body: {
                success: false,
                message: "WhatsApp n’a pas accepté l’envoi. Vérifiez la configuration du modèle de message.",
            },
        };
    }

    return {
        status: 200,
        body: {
            success: true,
            message: "Votre demande a été transmise à WhatsApp.",
        },
    };
}

module.exports = sendContactMessage;
