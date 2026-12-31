const webpush = require('web-push');

const publicKey = process.env.VAPID_PUBLIC_KEY;
const privateKey = process.env.VAPID_PRIVATE_KEY;
const subscriptionRaw = process.env.PUSH_SUBSCRIPTION;

if (!publicKey || !privateKey || !subscriptionRaw) {
  console.error('Missing required GitHub Secrets: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, or PUSH_SUBSCRIPTION.');
  process.exit(1);
}

webpush.setVapidDetails(
  'mailto:studyroom@example.com',
  publicKey,
  privateKey
);

const subscription = JSON.parse(subscriptionRaw);

const payload = JSON.stringify({
  title: 'Your study room',
  body: 'Time for one tiny study win, doctor. Even 10 minutes counts.'
});

webpush.sendNotification(subscription, payload)
  .then(() => {
    console.log('Push notification sent successfully!');
  })
  .catch((err) => {
    console.error('Failed to send push notification:', err.statusCode, err.body || err.message);
    process.exit(1);
  });
