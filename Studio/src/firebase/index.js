// functions/index.js
const functions = require('firebase-functions');
const admin = require('firebase-admin');
const cors = require('cors')({origin:true});

admin.initializeApp();

exports.countBooks = functions.https.onRequest((req, res) => {
  return cors(req, res, async () => {
    try {
      const snap = await admin.firestore().collection('books').get();
      res.status(200).send({count: snap.size});
    } catch (err) {
      console.error(err);
      res.status(500).send({error: 'Counting failed'});
    }
  });
});