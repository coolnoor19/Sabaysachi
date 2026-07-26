// import { NextResponse } from 'next/server';
// import { MongoClient } from 'mongodb';
// import { v4 as uuidv4 } from 'uuid';

// let client;
// let db;

// async function getDb() {
//   if (db) return db;
//   client = new MongoClient(process.env.MONGO_URL);
//   await client.connect();
//   db = client.db(process.env.DB_NAME || 'portfolio');
//   return db;
// }

// function corsHeaders() {
//   return {
//     'Access-Control-Allow-Origin': '*',
//     'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
//     'Access-Control-Allow-Headers': 'Content-Type',
//   };
// }

// export async function OPTIONS() {
//   return new NextResponse(null, { status: 204, headers: corsHeaders() });
// }

// export async function GET(request, { params }) {
//   const path = (params?.path || []).join('/');
//   try {
//     if (path === '' || path === 'health') {
//       return NextResponse.json({ ok: true, service: 'journalist-portfolio' }, { headers: corsHeaders() });
//     }
//     return NextResponse.json({ error: 'Not found' }, { status: 404, headers: corsHeaders() });
//   } catch (e) {
//     return NextResponse.json({ error: e.message }, { status: 500, headers: corsHeaders() });
//   }
// }

// export async function POST(request, { params }) {
//   const path = (params?.path || []).join('/');
//   try {
//     const body = await request.json().catch(() => ({}));
//     if (path === 'messages') {
//       const { name, email, message } = body || {};
//       if (!name || !email || !message) {
//         return NextResponse.json({ error: 'Missing fields' }, { status: 400, headers: corsHeaders() });
//       }
//       const database = await getDb();
//       const doc = {
//         id: uuidv4(),
//         name: String(name).slice(0, 200),
//         email: String(email).slice(0, 200),
//         message: String(message).slice(0, 5000),
//         createdAt: new Date().toISOString(),
//       };
//       await database.collection('messages').insertOne(doc);
//       return NextResponse.json({ ok: true, id: doc.id }, { headers: corsHeaders() });
//     }
//     return NextResponse.json({ error: 'Not found' }, { status: 404, headers: corsHeaders() });
//   } catch (e) {
//     return NextResponse.json({ error: e.message }, { status: 500, headers: corsHeaders() });
//   }
// }


import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "news.sabyasachi@gmail.com",
    pass: process.env.EMAIL_PASS || "tnbh marw mtcs fiir",
  },
});

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(),
  });
}

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required.",
        },
        {
          status: 400,
          headers: corsHeaders(),
        }
      );
    }

    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || "news.sabyasachi@gmail.com",
      replyTo: email,
      subject: `📩 New Portfolio Message from ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;padding:25px;max-width:600px">

          <h2 style="margin-bottom:20px;">
            New Contact Form Submission
          </h2>

          <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;">
            <tr>
              <td><strong>Name</strong></td>
              <td>${name}</td>
            </tr>

            <tr>
              <td><strong>Email</strong></td>
              <td>${email}</td>
            </tr>

            <tr>
              <td><strong>Message</strong></td>
              <td>${message.replace(/\n/g, "<br/>")}</td>
            </tr>
          </table>

          <hr style="margin:25px 0"/>

          <p>
            Reply to this email to respond directly to the sender.
          </p>

        </div>
      `,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Email sent successfully.",
      },
      {
        headers: corsHeaders(),
      }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send email.",
      },
      {
        status: 500,
        headers: corsHeaders(),
      }
    );
  }
}