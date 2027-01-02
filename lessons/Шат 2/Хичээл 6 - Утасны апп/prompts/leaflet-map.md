# Газрын зураг — Leaflet (OpenStreetMap)

Google Maps ажиллахгүй үед л (key, billing байхгүй). AI Studio chat-д бүтнээр нь өг.

```text
Google Maps-ийг (эсвэл статик зургийг) Leaflet-ээр соль. Leaflet + react-leaflet ашигла. Key хэрэггүй.
Google Maps-ийн script, MAPS_KEY-ийг кодоос хас.

- Tile: CARTO light (https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png),
  attribution: © OpenStreetMap contributors © CARTO — заавал харуул.
- Төв: Улаанбаатар (47.92, 106.92), zoom 12. Томруулж, чирж болно.
- Станц бүр жинхэнэ lat/lon дээр, AQI-ийн өнгөтэй дугуй marker, дотор нь AQI тоо.
  Дарвал: нэр, AQI, түвшин, шинэчилсэн цаг.
- Хайлт: станцын нэрээр хайхад тэр станц руу шилжиж popup нээгдэнэ.
- Баруун талын жагсаалтаас станц дарахад газрын зураг тэр станц руу шилжинэ.
- Leaflet-ийн CSS-ийг импортло — үгүй бол tile эвдэрнэ.
- Дизайныг хэвээр үлдээ, зөвхөн газрын зургийг соль. Дата /api/air-аас хэвээр.
```
