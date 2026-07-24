const docId = 'admin_accounts';
const projectId = 'robotic-century-498520-e2';
const dbId = 'ai-studio-thumbsyncclient-9a070013-569f-4149-8f2d-5603146c9313';
const apiKey = 'AIzaSyAtFJkMRreLow6x8-yc4Vd7mn6avCuQz3o';

const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${dbId}/documents/app_data?documentId=${docId}&key=${apiKey}`;

const payload = {
  fields: {
    items: {
      arrayValue: {
        values: [
          { stringValue: 'andreluiz1902@gmail.com' },
          { stringValue: 'decoalves1503@gmail.com' },
          { stringValue: 'twdrannokill@gmail.com' },
          { stringValue: 'apdesigncontactus@gmail.com' }
        ]
      }
    },
    updatedAt: {
      stringValue: new Date().toISOString()
    }
  }
};

fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(payload)
})
.then(res => res.json())
.then(data => console.log('Response:', data))
.catch(err => console.error(err));
