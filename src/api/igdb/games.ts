declare const process: { env: Record<string, string | undefined> }

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const clientId = process.env.IGDB_CLIENT_ID
  const rawToken = process.env.IGDB_ACCESS_TOKEN

  if (!clientId || !rawToken) {
    return res.status(500).json({ error: 'Mancano IGDB_CLIENT_ID o IGDB_ACCESS_TOKEN su Vercel' })
  }

  const authorization = rawToken.startsWith('Bearer ') ? rawToken : `Bearer ${rawToken}`

  try {
    const body = typeof req.body === 'string' ? req.body : String(req.body ?? '')

    const igdbRes = await fetch('https://api.igdb.com/v4/games', {
      method: 'POST',
      headers: {
        'Client-ID': clientId,
        Authorization: authorization,
        'Content-Type': 'text/plain',
      },
      body,
    })

    const data = await igdbRes.text()
    res.setHeader('Content-Type', 'application/json')
    return res.status(igdbRes.status).send(data)
  } catch (err) {
    return res.status(500).json({ error: 'Errore chiamata IGDB', details: String(err) })
  }
}
