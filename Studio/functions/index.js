// functions/index.js
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require("cors")({ origin: true });

admin.initializeApp();
const db = admin.firestore();

exports.countBooks = functions.https.onRequest((req, res) => {
  return cors(req, res, async () => {
    try {
      const snap = await db.collection("books").get();
      res.status(200).send({ count: snap.size });
    } catch (err) {
      console.error("Error counting books:", err);
      res.status(500).send({ error: "Counting failed" });
    }
  });
});

exports.addBook = functions.https.onRequest((req, res) => {
  return cors(req, res, async () => {
    if (req.method !== "POST") {
      return res.status(405).send({ error: "Only POST requests are allowed" });
    }

    const { title, author } = req.body;
    if (!title || !author) {
      return res.status(400).send({ error: "Missing title or author" });
    }

    try {
      const docRef = await db.collection("books").add({
        title,
        author,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });
      res.status(201).send({ id: docRef.id, message: "Book added successfully" });
    } catch (err) {
      console.error("Error adding book:", err);
      res.status(500).send({ error: "Failed to add book" });
    }
  });
});
