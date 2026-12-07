const assert = require("node:assert/strict");
const { once } = require("node:events");
const test = require("node:test");
const app = require("./server");
const nativeFetch = global.fetch;

const requiredWhatsAppVariables = [
    "WHATSAPP_ACCESS_TOKEN",
    "WHATSAPP_PHONE_NUMBER_ID",
    "WHATSAPP_API_VERSION",
    "WHATSAPP_TEMPLATE_NAME",
    "WHATSAPP_TEMPLATE_LANGUAGE",
];
const formPayload = {
    lastName: "Doe",
    firstName: "Jane",
    email: "jane@example.com",
    phone: "",
    organization: "",
    topic: "Autre demande",
    message: "Bonjour, je souhaite obtenir des renseignements.",
};

function setWhatsAppConfiguration(values) {
    for (const variable of requiredWhatsAppVariables) {
        if (values[variable] === undefined) {
            delete process.env[variable];
        } else {
            process.env[variable] = values[variable];
        }
    }
}

async function postContact(payload = formPayload) {
    const server = app.listen(0);
    await once(server, "listening");
    try {
        const response = await nativeFetch(
            `http://127.0.0.1:${server.address().port}/api/contact`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            },
        );
        return { status: response.status, body: await response.json() };
    } finally {
        await new Promise((resolve) => server.close(resolve));
    }
}

test("sends the contact form through the configured WhatsApp template", async () => {
    const originalFetch = global.fetch;
    const originalVariables = Object.fromEntries(
        requiredWhatsAppVariables.map((variable) => [variable, process.env[variable]]),
    );
    let apiRequest;
    setWhatsAppConfiguration({
        WHATSAPP_ACCESS_TOKEN: "test-token",
        WHATSAPP_PHONE_NUMBER_ID: "test-phone-id",
        WHATSAPP_API_VERSION: "vXX.X",
        WHATSAPP_TEMPLATE_NAME: "contact_request",
        WHATSAPP_TEMPLATE_LANGUAGE: "fr",
    });
    global.fetch = async (url, options) => {
        apiRequest = { url, options };
        return new Response(JSON.stringify({ messages: [{ id: "wamid.test" }] }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    };

    try {
        const { status, body: result } = await postContact();
        const requestBody = JSON.parse(apiRequest.options.body);

        assert.equal(status, 200);
        assert.equal(result.success, true);
        assert.match(apiRequest.url, /test-phone-id\/messages$/);
        assert.equal(apiRequest.options.headers.Authorization, "Bearer test-token");
        assert.equal(requestBody.to, "2290161614747");
        assert.equal(requestBody.template.name, "contact_request");
        assert.match(requestBody.template.components[0].parameters[0].text, /jane@example\.com/);
    } finally {
        global.fetch = originalFetch;
        setWhatsAppConfiguration(originalVariables);
    }
});

test("does not call WhatsApp when its server configuration is missing", async () => {
    const originalFetch = global.fetch;
    const originalVariables = Object.fromEntries(
        requiredWhatsAppVariables.map((variable) => [variable, process.env[variable]]),
    );
    let apiCalled = false;
    setWhatsAppConfiguration({});
    global.fetch = async () => {
        apiCalled = true;
        throw new Error("The WhatsApp API must not be called");
    };

    try {
        const { status, body: result } = await postContact();

        assert.equal(status, 503);
        assert.equal(result.success, false);
        assert.equal(apiCalled, false);
    } finally {
        global.fetch = originalFetch;
        setWhatsAppConfiguration(originalVariables);
    }
});

test("sends Vercel function requests through the same WhatsApp service", async () => {
    const { default: contactHandler } = await import("../api/contact.js");
    const originalFetch = global.fetch;
    const originalVariables = Object.fromEntries(
        requiredWhatsAppVariables.map((variable) => [variable, process.env[variable]]),
    );
    let statusCode;
    let responseBody;
    setWhatsAppConfiguration({
        WHATSAPP_ACCESS_TOKEN: "test-token",
        WHATSAPP_PHONE_NUMBER_ID: "test-phone-id",
        WHATSAPP_API_VERSION: "vXX.X",
        WHATSAPP_TEMPLATE_NAME: "contact_request",
        WHATSAPP_TEMPLATE_LANGUAGE: "fr",
    });
    global.fetch = async () => new Response(
        JSON.stringify({ messages: [{ id: "wamid.test" }] }),
        { status: 200, headers: { "Content-Type": "application/json" } },
    );

    try {
        await contactHandler(
            { method: "POST", body: formPayload },
            {
                status(code) {
                    statusCode = code;
                    return this;
                },
                json(body) {
                    responseBody = body;
                    return this;
                },
            },
        );

        assert.equal(statusCode, 200);
        assert.equal(responseBody.success, true);
    } finally {
        global.fetch = originalFetch;
        setWhatsAppConfiguration(originalVariables);
    }
});
