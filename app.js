const express = require("express");
const path = require("path");

const app = express();
const port = 3000;

// Serve the stylesheet from the public folder.
app.use(express.static(path.join(__dirname, "public")));

// Only allow pages to be viewed on weekdays from 9:00 to before 17:00.
app.use((req, res, next) => {
  const now = new Date();
  const weekday = now.getDay() >= 1 && now.getDay() <= 5;
  const openHours = now.getHours() >= 9 && now.getHours() < 17;

  if (weekday && openHours) {
    return next();
  }

  res.status(403).send("<h1>We’re closed</h1><p>Please visit Monday through Friday, 9:00–17:00.</p>");
});

function renderPage(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <header>
      <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/services">Our Services</a>
        <a href="/contact">Contact us</a>
      </nav>
    </header>
    <main>
      ${content}
    </main>
  </body>
</html>`;
}

app.get("/", (req, res) => {
  res.send(renderPage("Home", "<h1>Welcome</h1><p>Welcome to our website. We’re here to help.</p>"));
});

app.get("/services", (req, res) => {
  res.send(renderPage("Our Services", "<h1>Our Services</h1><p>We offer friendly, reliable services to meet your needs.</p>"));
});

app.get("/contact", (req, res) => {
  res.send(renderPage("Contact us", "<h1>Contact us</h1><p>We’d love to hear from you. Get in touch during our business hours.</p>"));
});

app.listen(port, () => {
  console.log(`App is running at http://localhost:${port}`);
});
