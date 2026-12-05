const recipientEmail = "arifdeep75@gmail.com";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errorResponse(message, status) {
  return Response.json({ error: message }, { status });
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return errorResponse("Please submit the form using valid JSON.", 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return errorResponse("Please provide valid contact form details.", 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";

  if (website) {
    return errorResponse("The form submission could not be processed.", 400);
  }

  if (
    !name ||
    name.length > 100 ||
    !emailPattern.test(email) ||
    email.length > 254 ||
    !subject ||
    subject.length > 160 ||
    /[\r\n]/.test(subject) ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return errorResponse(
      "Check the required fields and try submitting the form again.",
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const senderEmail = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !senderEmail) {
    return errorResponse(
      "Email delivery is not configured yet. Your message was not sent.",
      503,
    );
  }

  let providerResponse;

  try {
    providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: senderEmail,
        to: [recipientEmail],
        reply_to: email,
        subject: `Portfolio contact: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });
  } catch {
    return errorResponse(
      "The email provider could not be reached. Your message was not sent.",
      502,
    );
  }

  if (!providerResponse.ok) {
    console.error("Resend email delivery failed", {
      status: providerResponse.status,
    });
    return errorResponse(
      "The email provider could not accept your message. It was not sent.",
      502,
    );
  }

  return Response.json({ message: "Your message was sent." });
}
