const express = require('express');
const bodyParser = require('body-parser');
const line = require('@line/bot-sdk');
const config = require('./config');

const app = express();
const PORT = process.env.PORT || 3000;

const client = new line.Client(config);

app.use(bodyParser.json());

app.post('/webhook', line.middleware(config), (req, res) => {
  Promise
    .all(req.body.events.map(handleEvent))
    .then(result => res.json(result))
    .catch(err => {
      console.error(err);
      res.status(500).end();
    });
});

function handleEvent(event) {
  if (event.type !== 'message' || event.message.type !== 'text') {
    return Promise.resolve(null);
  }

  return client.replyMessage(event.replyToken, {
    type: 'text',
    text: `You said: ${event.message.text}`
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
const cron = require('node-cron');

cron.schedule('0 9 * * *', () => {
  client.pushMessage('USER_ID', {
    type: 'text',
    text: 'Good morning! ☀️'
  });
});n