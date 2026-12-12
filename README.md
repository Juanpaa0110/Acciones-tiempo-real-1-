# Acción en tiempo real

Página web que muestra el precio de una acción y lo grafica en vivo (consulta cada 5 s).

## Requisitos
- Node.js 20.6 o superior (https://nodejs.org)
- Clave gratuita de Finnhub (https://finnhub.io → Register → copia tu API key)

## Pasos
1. Copia `.env.example` como `.env` y pega tu clave en `FINNHUB_API_KEY`.
2. En esta carpeta ejecuta: `npm start`
3. Abre http://localhost:3000 y escribe otro símbolo (TSLA, MSFT, etc.) si quieres.

## Notas
- La clave vive solo en el servidor (`server.js`); el navegador nunca la ve.
- Fuera del horario del mercado el precio no cambia; la página lo avisa.
- El plan gratuito tiene límite de consultas (~60 por minuto); 5 s por consulta lo respeta.
- Solo informativo, no es asesoría de inversión.
