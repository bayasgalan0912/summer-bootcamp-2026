# Дасгал 1 — Дата → Firestore (сервер)

AI Studio chat-д бүтнээр нь өг.

```text
Vercel serverless function api/air.js нэм. WAQI токен: process.env.WAQI_TOKEN.
Firestore-д энгийн Firebase JS SDK-аар хандана: api/_firebase.js үүсгэж firebase.ts-ийн config-ийг хуул
(энэ config нууц биш). Admin SDK, service account бүү ашигла.

api/air.js:
1. Firestore cache/latest уншина. updatedAt 10 минутаас шинэ бол түүнийгээ буцаа (WAQI-г дуудахгүй).
2. Хуучин бол WAQI-аас татна:
   https://api.waqi.info/map/bounds/?latlng=47.80,106.70,48.00,107.10&token=...
   aqi нь "-" бол алгас.
3. Код дотор тооцоол: станц бүрийн түвшин (AQI дүрэм), хотын дундаж AQI, хамгийн цэвэр / бохир 3.
4. Хадгална:
   - cache/latest — { stations, avgAqi, level, updatedAt: serverTimestamp() }
   - readings/{автомат id} — { avgAqi, level, stationCount, at: serverTimestamp() }  (түүх)
   Талбарын нэрийг яг ингэж бич — Firestore Rules шалгана.
5. JSON буцаана.

Апп: WAQI-г шууд дуудахаа боль, /api/air-аас унш. VITE_WAQI_TOKEN-ийг кодоос хас.
Түүх: readings-ээс сүүлийн 24 цагийн дундаж AQI-г жижиг графикаар харуул.
```
