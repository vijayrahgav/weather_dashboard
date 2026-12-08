* { box-sizing: border-box; font-family: system-ui, sans-serif; }
body { background: linear-gradient(135deg, #0ea5e9, #1d4ed8); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; margin: 0; }
.weather-card { background: #ffffff; width: 100%; max-width: 420px; padding: 24px; border-radius: 16px; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2); text-align: center; }
h1 { margin-top: 0; color: #0f172a; font-size: 1.5rem; }
#search-form { display: flex; gap: 8px; margin-bottom: 16px; }
#city-input { flex: 1; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 16px; }
button { padding: 10px 16px; border: none; border-radius: 8px; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer; }
.status { color: #dc2626; font-weight: 500; min-height: 20px; margin: 8px 0; }
.hidden { display: none; }
#city-name { margin: 8px 0; color: #1e293b; }
.temp { font-size: 3rem; font-weight: 700; color: #0284c7; margin: 10px 0 20px; }
.metrics { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.metric-box { background: #f1f5f9; padding: 12px; border-radius: 10px; }
.metric-box span { display: block; font-size: 0.85rem; color: #64748b; margin-bottom: 4px; }
.metric-box strong { font-size: 1.1rem; color: #0f172a; }
  
