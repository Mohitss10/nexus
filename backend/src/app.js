
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

//routes :: auth
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


//using route :: auth
app.use("/api/auth", authRoutes);

// Beautiful Nexus API Status Page
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Nexus API Status</title>

      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          background: #0B0D12;
          color: #F1F3F9;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .container {
          width: 100%;
          max-width: 650px;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 40px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 21px;
          font-weight: bold;
        }

        .logo-icon {
          background: #7C6CFF;
          padding: 10px;
          border-radius: 10px;
        }

        .status {
          background: #123322;
          color: #22C55E;
          padding: 9px 14px;
          border-radius: 30px;
          font-size: 12px;
        }

        .heading {
          margin-bottom: 25px;
        }

        .heading h1 {
          font-size: 32px;
          margin-bottom: 10px;
        }

        .heading p {
          color: #9298A8;
          line-height: 1.6;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }

        .card {
          background: #161922;
          border: 1px solid #272B36;
          padding: 22px;
          border-radius: 14px;
        }

        .card p {
          color: #9298A8;
          font-size: 13px;
          margin-bottom: 12px;
        }

        .card h3 {
          font-size: 18px;
        }

        .online {
          color: #22C55E;
        }

        .endpoints {
          margin-top: 20px;
          background: #161922;
          border: 1px solid #272B36;
          border-radius: 14px;
          padding: 22px;
        }

        .endpoints h3 {
          margin-bottom: 20px;
        }

        .endpoint {
          display: flex;
          justify-content: space-between;
          margin-top: 15px;
          font-size: 14px;
        }

        .endpoint span:last-child {
          color: #22C55E;
        }

        footer {
          text-align: center;
          color: #9298A8;
          font-size: 12px;
          margin-top: 35px;
        }

        @media (max-width: 480px) {
          .header {
            align-items: flex-start;
            gap: 15px;
            flex-direction: column;
          }

          .heading h1 {
            font-size: 27px;
          }
        }
      </style>
    </head>

    <body>
      <main class="container">

        <header class="header">
          <div class="logo">
            <span class="logo-icon">✦</span>
            NEXUS API
          </div>
          <span class="status">● All Systems Operational</span>
        </header>

        <section class="heading">
          <h1>Backend Status</h1>
          <p>
            Welcome to Nexus 2.0 API infrastructure.
            Your backend service is running.
          </p>
        </section>

        <section class="grid">
          <div class="card">
            <p>API SERVER</p>
            <h3 class="online">● Online</h3>
          </div>

          <div class="card">
            <p>MONGODB DATABASE</p>
            <h3 class="online">● Connected</h3>
          </div>

          <div class="card">
            <p>ENVIRONMENT</p>
            <h3>Development</h3>
          </div>

          <div class="card">
            <p>DATABASE NAME</p>
            <h3>nexus</h3>
          </div>
        </section>

        <section class="endpoints">
          <h3>Available Endpoints</h3>

          <div class="endpoint">
            <span>GET /</span>
            <span>200 OK</span>
          </div>

          <div class="endpoint">
            <span>GET /api/health</span>
            <span>200 OK</span>
          </div>
        </section>

        <footer>
          Nexus 2.0 · API Infrastructure · Built with Express.js
        </footer>

      </main>
    </body>
    </html>
  `);
});

// Health check API (JSON)
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Nexus backend is healthy",
  });
});

export default app;
