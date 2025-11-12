/**
 * Importer script: import JSON or CSV into Firestore using Firebase Admin SDK.
 * Usage: node importer.js path/to/file.json
 */
const fs = require('fs');
const admin = require('firebase-admin');
const path = require('path');
const csv = require('csv-parser');

const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || './serviceAccount.json';
admin.initializeApp({ credential: admin.credential.cert(require(serviceAccountPath)) });
const db = admin.firestore();

async function importJSON(file){
  const raw = fs.readFileSync(file,'utf8');
  const arr = JSON.parse(raw);
  for(const item of arr){
    const data = { address: item.address, price: item.price, beds: item.beds, baths: item.baths, sqft: item.sqft, images: item.images || [], agent: item.agent || {} };
    await db.collection('listings').add(data);
    console.log('imported', item.address);
  }
}

async function importCSV(file){
  const rows = [];
  fs.createReadStream(file).pipe(csv()).on('data', (data) => rows.push(data)).on('end', async () => {
    for(const r of rows){
      const data = {
        address: r.address || r.Address,
        price: r.price || r.Price,
        beds: Number(r.beds || r.Beds || 0),
        baths: Number(r.baths || r.Baths || 0),
        sqft: Number(r.sqft || r.SqFt || 0),
        images: r.images ? r.images.split('|') : [],
        agent: { name: r.agent_name || '', email: r.agent_email || '' }
      };
      await db.collection('listings').add(data);
      console.log('imported', data.address);
    }
    console.log('CSV import done');
  });
}

(async ()=>{
  const f = process.argv[2];
  if(!f){ console.error('specify file'); process.exit(1); }
  const ext = path.extname(f).toLowerCase();
  if(ext === '.json') await importJSON(f);
  else await importCSV(f);
  console.log('done');
  process.exit(0);
})();
