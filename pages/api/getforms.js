import { put, get } from "@vercel/blob";

export default async function handler(req, res) {
  if (req.method == 'GET') {
    try {
      const currentRequests = await get("emails.json", {
        access: 'private',
        token: process.env.BLOB_READ_WRITE_TOKEN,
      })
      let newRequests
      if(currentRequests){
        const text = await new Response(currentRequests.stream).text()
        newRequests = text ? JSON.parse(text) : []
      } else{
        newRequests = []
      }

      return res.status(200).json({ success: true, requests: newRequests });
    } catch (error) {
      console.error('Upload error:', error);
      return res.status(500).json({ error: error.message });
    }
  } else if (req.method == 'DELETE'){
      const { email, id } = req.body;

      const currentRequests = await get("emails.json", {
        access: 'private',
        token: process.env.BLOB_READ_WRITE_TOKEN,
      })
      let newRequests
      if(currentRequests){
        const text = await new Response(currentRequests.stream).text()
        newRequests = text ? JSON.parse(text) : []
      } else{
        newRequests = []
      }
      newRequests = newRequests.filter(function(item) {
        return ((item.id !== id) && (item.email !== email))
      })
      console.log(newRequests)

      const { url } = await put(`emails.json`, JSON.stringify(newRequests), {
        access: 'private',
        token: process.env.BLOB_READ_WRITE_TOKEN,
        allowOverwrite: true,
      });

      return res.status(200).json({ success: true, url });
  } else {
    return res.status(405).json({ error: 'Method not allowed' });
  }
}