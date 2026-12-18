// Shared by the form (browser) and the API route (server): one set of rules.
export const LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v) => (typeof v === "string" ? v.trim() : "");

export function validateContact(input) {
  const v = input && typeof input === "object" ? input : {};
  const name = str(v.name), email = str(v.email), subject = str(v.subject), message = str(v.message);
  const errors = {};

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < LIMITS.name.min) errors.name = `Name must be at least ${LIMITS.name.min} characters.`;
  else if (name.length > LIMITS.name.max) errors.name = `Name must be ${LIMITS.name.max} characters or fewer.`;

  if (!email) errors.email = "Please enter your email.";
  else if (email.length > LIMITS.email.max || !EMAIL.test(email)) errors.email = "Please enter a valid email address.";

  if (!subject) errors.subject = "Please add a subject.";
  else if (subject.length < LIMITS.subject.min) errors.subject = `Subject must be at least ${LIMITS.subject.min} characters.`;
  else if (subject.length > LIMITS.subject.max) errors.subject = `Subject must be ${LIMITS.subject.max} characters or fewer.`;

  if (!message) errors.message = "Please write a message.";
  else if (message.length < LIMITS.message.min) errors.message = `Message must be at least ${LIMITS.message.min} characters.`;
  else if (message.length > LIMITS.message.max) errors.message = `Message must be ${LIMITS.message.max} characters or fewer.`;

  return errors;
}
