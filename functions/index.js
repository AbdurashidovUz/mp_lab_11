const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

exports.helloWorld = functions.https.onRequest((request, response) => {
    response.json({
        message: 'Hello from Firebase Cloud Functions!',
        timestamp: new Date().toISOString(),
        status: 'success'
    });
});

exports.onMessageCreated = functions.firestore
    .document('messages/{docId}')
    .onCreate((snap, context) => {
        const newValue = snap.data();
        const docId = context.params.docId;

        console.log('New message created!');
        console.log('Document ID:', docId);
        console.log('Message text:', newValue.text);
        console.log('Created at:', newValue.createdAt);

        return null;
    });

exports.onMessageUpdated = functions.firestore
    .document('messages/{docId}')
    .onUpdate((change, context) => {
        const newValue = change.after.data();
        const previousValue = change.before.data();
        const docId = context.params.docId;

        console.log('Message updated!');
        console.log('Document ID:', docId);
        console.log('Old text:', previousValue.text);
        console.log('New text:', newValue.text);

        return null;
    });

exports.onMessageDeleted = functions.firestore
    .document('messages/{docId}')
    .onDelete((snap, context) => {
        const deletedValue = snap.data();
        const docId = context.params.docId;

        console.log('Message deleted!');
        console.log('Document ID:', docId);
        console.log('Deleted text:', deletedValue.text);

        return null;
    });
