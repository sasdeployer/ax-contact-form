# Contact form

A small Next.js contact form: name, email, subject and message, with floating labels, validation in the browser and on the server, a loading state on the button, and success and error messages.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # validation rules
npm run build && npm start
```

`POST /api/contact` checks the message with the same rules as the form and replies `{ "ok": true }`. This demo does not send or store messages.
