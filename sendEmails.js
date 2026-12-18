
// sendEmails.js
const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");
require("dotenv").config();

// ---------- CONFIGURATION ---------- //
const YOUR_EMAIL = process.env.YOUR_EMAIL;
const YOUR_APP_PASSWORD = process.env.YOUR_APP_PASSWORD;

const RESUME_PATH = path.join(
  __dirname,
  "Amar_dutt_upadhyay_4PYOE_SFSD.pdf"
);

const RESUME_FILENAME = "Amar_Dutt_Upadhyay_Resume.pdf";

const EMAIL_SUBJECT =
  "Application for Full Stack / Node.js Developer - 4+ Years Experience";

const EMAIL_BODY = `
Dear HR,

I hope you are doing well.

I am writing to express my interest in suitable Full Stack Developer / Node.js Developer opportunities at your organization.

I have 4+ years of professional experience in software development, specializing in JavaScript, TypeScript, Node.js, React.js, and Next.js. My experience includes building scalable REST APIs, microservices, real-time applications, database optimization, Redis caching, automation workflows, and cloud-based deployments.

Currently, I am working as a Senior Full Stack Developer at AAK Venture Private Limited, where I am responsible for developing production-grade applications, backend services, business workflows, and application infrastructure.

Some highlights of my technical experience include:

• Backend Development:
Node.js, Express.js, Nest.js, REST APIs, Microservices, RabbitMQ, WebSockets and Socket.IO.

• Frontend Development:
React.js, Next.js, JavaScript and TypeScript.

• Database & Performance Optimization:
MySQL, MongoDB, Redis, database optimization, query optimization and caching strategies. Optimized 150+ MySQL queries, reducing average server response time from 300ms to below 100ms.

• Cloud & DevOps:
AWS, Amazon S3, EC2, Docker, Linux, Nginx, PM2 and CI/CD.

• Automation & AI:
Playwright, browser automation, workflow automation, AI APIs and AI-assisted development.

I have worked on several production-level applications, including:

1. NamoCart - A full-stack e-commerce platform supporting product catalogs, inventory, customer accounts, authentication, search, orders and administrative workflows.

2. MyMaster11 - A fantasy sports platform involving scalable REST APIs, real-time leaderboards, Redis caching, contest management and background job processing.

3. Sportswiz - A real-time cricket platform delivering live scores, commentary, schedules and player statistics using Node.js, Nest.js, Redis, RabbitMQ and Socket.IO.

4. Opinion Trading Platform - A real-time prediction-based trading platform involving live price updates, transaction handling, event-driven architecture and backend performance optimization.

I am passionate about building efficient, scalable and maintainable applications, and I enjoy solving complex engineering challenges.

Please find my updated resume attached for your consideration. I would appreciate the opportunity to discuss how my technical skills and experience could contribute to your engineering team.

Portfolio: ${process.env.PORTFOLIO || ""}
LinkedIn: ${process.env.LINKEDIN || ""}
GitHub: ${process.env.GITHUB || ""}
Projects: ${process.env.PROJECTS || ""}

Thank you for your time and consideration. I look forward to hearing from you.

Best regards,
Amar Dutt Upadhyay
Phone: ${process.env.YOUR_MOBILE || "+91 7272096364"}
Email: ${YOUR_EMAIL}
Portfolio: ${process.env.PORTFOLIO || "www.amarduttupadhyay.in"}
`;

// ---------- VALIDATE CONFIGURATION ---------- //
if (!YOUR_EMAIL || !YOUR_APP_PASSWORD) {
  throw new Error("Please configure YOUR_EMAIL and YOUR_APP_PASSWORD in .env");
}

if (!fs.existsSync(RESUME_PATH)) {
  throw new Error(`Resume not found: ${RESUME_PATH}`);
}

// ---------- READ EMAILS FROM JSON ---------- //
const emailsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "emails.json"), "utf8")
);

const emailList = [...new Set(
  (emailsData.emails || [])
    .map(email => email.trim())
    .filter(Boolean)
)];

if (emailList.length === 0) {
  throw new Error("No email addresses found in emails.json");
}

// ---------- SETUP MAILER ---------- //
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: YOUR_EMAIL,
    pass: YOUR_APP_PASSWORD,
  },
});

// ---------- DELAY HELPER ---------- //
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ---------- SEND EMAILS ONE BY ONE ---------- //
async function sendEmails() {
  console.log(`Starting email campaign...`);
  console.log(`Total recipients: ${emailList.length}`);
  console.log(`Resume: ${RESUME_FILENAME}\n`);

  // Verify SMTP connection
  await transporter.verify();
  console.log("SMTP connection successful.\n");

  let successCount = 0;
  let failedCount = 0;

  for (const email of emailList) {
    try {
      const info = await transporter.sendMail({
        from: `"Amar Dutt Upadhyay" <${YOUR_EMAIL}>`,
        to: email,
        subject: EMAIL_SUBJECT,
        text: EMAIL_BODY,
        attachments: [
          {
            filename: RESUME_FILENAME,
            path: RESUME_PATH,
            contentType: "application/pdf",
          },
        ],
      });

      successCount++;
      console.log(`SUCCESS: ${email} | Message ID: ${info.messageId}`);

    } catch (error) {
      failedCount++;
      console.error(`FAILED: ${email} | ${error.message}`);
    }

    // Wait 5 seconds before next recipient
    await wait(5000);
  }

  console.log("\n========== EMAIL SUMMARY ==========");
  console.log(`Total: ${emailList.length}`);
  console.log(`Successful: ${successCount}`);
  console.log(`Failed: ${failedCount}`);
  console.log("===================================\n");
}

sendEmails().catch(error => {
  console.error("Email campaign error:", error.message);
  process.exitCode = 1;
});
