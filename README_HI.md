# SPARTA ARCADE — Vercel + Filebase

यह starter project Vercel पर वेबसाइट और server API चलाता है। गेम ISO Filebase के private bucket में रहती है। API एक short-lived signed URL बनाती है; Filebase keys browser में नहीं जातीं।

## जरूरी बात
इस project में PSP के लिए EmulatorJS का PSP/PPSSPP core इस्तेमाल होता है। PSP core को threads और cross-origin isolation headers चाहिए। Android फोन पर 431 MB ISO चलने में समय, RAM और बहुत data लग सकता है। हर फोन/browser पर performance समान नहीं होगी।

केवल वही game files जोड़ें जिन्हें host और public visitors तक पहुँचाने के अधिकार आपके पास हैं। किसी game की copy होना अपने-आप public distribution permission नहीं देता।

## GitHub में जोड़ना
1. इस ZIP को extract करें।
2. सभी files/folders को अपनी GitHub repository के root में upload करें।
3. Commit changes करें।

## Vercel में जोड़ना
1. Vercel में Import Project → GitHub repository चुनें।
2. Framework Preset: Other.
3. Root Directory: `./`
4. Build Command खाली रखें; Output Directory `public` न रखें क्योंकि API function भी deploy होनी है। Vercel static files `public` से serve करेगा।
5. Deploy करें।

## Environment Variables
Vercel → Project → Settings → Environment Variables में:
- `FILEBASE_KEY` = Filebase Access Key ID
- `FILEBASE_SECRET` = Filebase Secret Access Key
- `FILEBASE_BUCKET` = `godfwar-100`
- `FILEBASE_OBJECT_KEY` = `GOD OF WAR BY AR CREATIVE™.iso`

Production, Preview, Development select करके Save करें। फिर Deployments में जाकर latest deployment को Redeploy करें।

## Test
Website खोलें और Play Now दबाएँ। API test के लिए:
`https://YOUR-PROJECT.vercel.app/api/game-url`

Successful response में `url` मिलेगी। यह temporary private link है; इसे public post में share न करें।

## Troubleshooting
- `Server setup incomplete`: Vercel environment variables check करें और redeploy करें।
- `Could not create temporary game link`: bucket name और exact object key spelling check करें।
- Emulator blank: browser refresh करें; latest Chrome इस्तेमाल करें; cross-origin isolation headers deploy हुए हैं या नहीं check करें।
- Game slow/crash: PSP browser emulation भारी है; 431 MB game के लिए पर्याप्त free RAM और fast connection चाहिए।
- Signed URL 1 घंटे बाद expire होती है। Play शुरू करने के बाद लंबा pause/refresh हो तो page reload करके नया link लें।

## Local development
Node.js install होने पर:
`npm install`
`npx vercel dev`

Vercel environment variables को local `.env.local` में रख सकते हैं। इसे GitHub पर commit न करें।
