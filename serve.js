const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


const transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 587,
  auth: {
    user: "1b8c6dca89566f",
    pass: "3519bf2b59f966"
  }
});

app.post("/send-email", async (req, res) => {
  const { to, subject, body } = req.body;

  try {
    await transporter.sendMail({
      from: '"SAPUI5 App" <no-reply@sapui5.com>',
      to,
      subject,
      text: body
    });

    res.send({ success: true });
  } catch (err) {
    console.error("Erro ao enviar:", err);
    res.status(500).send({ success: false, error: err.message });
  }
});

app.listen(3000, () => console.log("Servidor a correr na porta 3000"));