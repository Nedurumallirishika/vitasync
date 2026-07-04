import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { Order, PatientLog, UserProfile, Alarm } from './src/types';
import { DAILY_TIPS, PHARMACIES } from './src/data';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
const geminiKey = process.env.GEMINI_API_KEY;

if (geminiKey && geminiKey !== "MY_GEMINI_API_KEY" && geminiKey.trim() !== "") {
  try {
    ai = new GoogleGenAI({
      apiKey: geminiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API Client initialized successfully.");
  } catch (error) {
    console.error("Failed to initialize Gemini Client:", error);
  }
} else {
  console.log("No valid GEMINI_API_KEY found, running in fallback mode.");
}

// In-Memory Shared Real-time Database State (Persisted during app container runtime)
let usersState: UserProfile[] = [
  { id: 'usr-1', email: 'patient@vitasync.com', name: 'John Doe', role: 'patient', needs: ['hypertension', 'diabetes'], age: 45, gender: 'Male', phone: '+1 (555) 987-6543', address: '789 Pine Street, Green Valley' },
  { id: 'usr-2', email: 'doctor@vitasync.com', name: 'Dr. Sarah Carter', role: 'doctor', specialty: 'Cardiologist & Endocrinologist', hospital: 'Metro General Health', licenseNumber: 'LIC-774920' },
  { id: 'usr-3', email: 'pharmacy@vitasync.com', name: 'SyncCare Pharmacy', role: 'pharmacy', storeName: 'SyncCare Medical & Healthy Foods', storeAddress: '450 Health Avenue, Suite A', deliveryRange: '5 miles' }
];

let logsState: PatientLog[] = [
  {
    id: 'log-1',
    patientId: 'usr-1',
    patientName: 'John Doe',
    patientAge: 45,
    date: '2026-07-03',
    activity: 'Completed a 30-minute light morning walk. Drank 2 liters of water.',
    problems: 'Felt slight dizziness in the afternoon around 3 PM after lunch. Checked blood pressure, it was 138/88.',
    doctorAdvice: 'Hello John, your walk and hydration are excellent. The dizziness could be a mild postprandial dip combined with blood pressure fluctuation. Make sure to cut down sodium in your lunch, and rest for 15 minutes after eating. Continue monitoring!',
    doctorName: 'Dr. Sarah Carter',
    solution: 'Reduce high-sodium lunches. Incorporate more potassium-rich foods (banana, avocado) to naturally balance pressure.',
    dateCreated: '2026-07-03T15:30:00-07:00'
  },
  {
    id: 'log-2',
    patientId: 'usr-1',
    patientName: 'John Doe',
    patientAge: 45,
    date: '2026-07-04',
    activity: 'Morning stretching, took Levothyroxine and Metformin on schedule.',
    problems: 'Felt energized in the morning, but minor acidity after dinner.',
    solution: 'Avoid lying down immediately after dinner. Drink a glass of warm fennel or cumin water.',
    dateCreated: '2026-07-04T08:00:00-07:00'
  }
];

let ordersState: Order[] = [
  {
    id: 'ord-101',
    patientId: 'usr-1',
    patientName: 'John Doe',
    patientPhone: '+1 (555) 987-6543',
    patientAddress: '789 Pine Street, Green Valley',
    storeId: 'pharm-1',
    storeName: 'SyncCare Medical & Healthy Foods',
    items: [
      { id: 'med-liso', name: 'Lisinopril (10mg - 30 tablets)', type: 'medicine', quantity: 1, price: 12.99 },
      { id: 'food-oats', name: 'Organic Rolled Oats (1kg)', type: 'food', quantity: 2, price: 4.99 }
    ],
    status: 'pending',
    total: 22.97,
    dateCreated: '2026-07-04T01:30:00-07:00'
  }
];

// Helper to analyze symptom text when Gemini is offline/missing
function fallbackAnalyzeSymptoms(activity: string, problems: string): string {
  const prob = (problems + ' ' + activity).toLowerCase();
  let suggestions = "### Traditional Home Ingredient Solutions\n\n";

  if (prob.includes('dizzy') || prob.includes('blood pressure') || prob.includes('hypertension') || prob.includes('headache')) {
    suggestions += `* **Warm Cumin (Zeera) & Coriander Water**: Boil 1 tsp of cumin and coriander seeds in water. Drink in the morning to calm body heat, improve circulation, and regulate mild arterial pressure spikes.\n`;
    suggestions += `* **Garlic and Lemon Blend**: Eat one tiny clove of crushed raw garlic with 1 tsp of fresh lemon juice in the morning. Garlic is a potent natural vasodilator.\n`;
    suggestions += `* **Magnesium Lift**: Eat a handful of raw pumpkin seeds or almonds to soothe nerve and vascular tension.\n\n`;
    suggestions += `*Advice: Please rest in a cool, ventilated room when feeling dizzy. Avoid high-sodium packed food items.*`;
  } else if (prob.includes('acidity') || prob.includes('gerd') || prob.includes('stomach') || prob.includes('reflux') || prob.includes('burn')) {
    suggestions += `* **Fennel (Saunf) & Cardamom Water**: Chew on 1 tsp of roasted fennel seeds after your meals or boil them to drink warm. It instantly neutralizes reflux.\n`;
    suggestions += `* **Cold Almond Milk**: Sip 3-4 tablespoons of cold, unsweetened almond milk to neutralize stomach acids instantly without triggering reflux.\n`;
    suggestions += `* **Banana Coating**: Eat a ripe banana. It is highly alkaline and coats the sensitive esophageal lining.\n\n`;
    suggestions += `*Advice: Avoid eating within 3 hours of sleeping. Sleep with your head elevated.*`;
  } else if (prob.includes('sugar') || prob.includes('glucose') || prob.includes('diabetes') || prob.includes('fatigue')) {
    suggestions += `* **Cinnamon (Dalchini) Water**: Stir 1/4 tsp of pure cinnamon powder into warm water and drink. Cinnamon improves insulin sensitivity.\n`;
    suggestions += `* **Fenugreek (Methi) Seeds**: Soak 1 tsp of fenugreek seeds in water overnight, drink the water and chew the seeds in the morning.\n`;
    suggestions += `* **Chia Seed Gel**: Mix chia seeds in water for 15 minutes. It slows carbohydrate digestion and prevents glucose spikes.\n\n`;
    suggestions += `*Advice: Ensure regular mealtimes. Do not skip breakfast when taking glucose regulators.*`;
  } else if (prob.includes('cough') || prob.includes('asthma') || prob.includes('breathing') || prob.includes('throat')) {
    suggestions += `* **Ginger, Honey & Black Pepper elixir**: Mix 1 tsp of fresh ginger juice with 1 tsp of raw organic honey and a tiny pinch of crushed black pepper. Sip slowly.\n`;
    suggestions += `* **Warm Basil (Tulsi) Tea**: Steep 5-6 fresh Tulsi leaves in hot water. It has natural bronchodilatory properties.\n`;
    suggestions += `* **Turmeric Milk**: Drink warm almond or coconut milk with 1/2 tsp of turmeric and a tiny pinch of black pepper before bed.\n\n`;
    suggestions += `*Advice: Stay away from cold water, cold winds, or dust. Keep your rescue inhaler handy.*`;
  } else if (prob.includes('joint') || prob.includes('pain') || prob.includes('arthritis') || prob.includes('stiff')) {
    suggestions += `* **Ginger-Turmeric warm infusion**: Both are highly potent natural anti-inflammatories. Drink twice daily.\n`;
    suggestions += `* **Epsom Salt warm soak**: If joints are swollen, soak hands or feet in warm water mixed with Epsom salt to let magnesium absorb.\n`;
    suggestions += `* **Sesame Oil massage**: Gently rub warm organic sesame oil mixed with a pinch of camphor on stiff joints.\n\n`;
    suggestions += `*Advice: Gentle stretching in the morning helps relieve overnight stiffness.*`;
  } else {
    suggestions += `* **Warm Lemon-Honey Water**: Drink a glass of warm water with juice of half a lemon and 1 tsp of honey in the morning to flush out metabolic toxins and boost baseline immunity.\n`;
    suggestions += `* **Mint-Ginger cooling tea**: To relieve fatigue, improve digestion, and refresh mind.\n`;
    suggestions += `* **Almond-Walnut mix**: Eat a small handful of pre-soaked almonds and walnuts to feed healthy brain cells.\n\n`;
    suggestions += `*Advice: Stay hydrated (2.5L+ water daily) and ensure a consistent sleep-wake schedule.*`;
  }
  return suggestions;
}

// ---------------- API ENDPOINTS ----------------

// 1. GET HEALTH TIP (Uses Gemini if available)
app.get('/api/health-tip', async (req, res) => {
  if (ai) {
    try {
      const prompt = `Generate one short, highly engaging, and practical "Healthy Daily Tip" for chronic disease management or daily wellness.
Important Requirements:
1. It MUST center on using easily available household kitchen ingredients (e.g., cumin/zeera, ginger, turmeric, cardamom, fennel seeds, lemon, raw honey, warm water).
2. Format the response EXACTLY as a JSON object with these fields:
- tip: A catchy 1-sentence tip.
- ingredients: A small array of kitchen ingredients needed.
- instructions: 1-2 sentence simple preparation steps.
- benefit: Why this is extremely healthy.
- category: A category name (e.g., "Digestive Wellness", "Sugar Control", "Heart Care").

Keep the tone friendly, objective, and warm. Ensure the JSON is valid and clean. DO NOT return markdown headers, return only raw JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });

      const responseText = response.text || '';
      try {
        const parsedTip = JSON.parse(responseText.trim());
        return res.json(parsedTip);
      } catch (parseErr) {
        console.error("Failed to parse Gemini JSON, falling back.", parseErr);
      }
    } catch (apiErr) {
      console.error("Gemini Health Tip Generation error:", apiErr);
    }
  }

  // Fallback to random local tip
  const randomIndex = Math.floor(Math.random() * DAILY_TIPS.length);
  const selectedTip = DAILY_TIPS[randomIndex];
  res.json(selectedTip);
});

// 2. ANALYZE SYMPTOMS / PROBLEMS (Uses Gemini if available)
app.post('/api/analyze-symptoms', async (req, res) => {
  const { activity, problems } = req.body;
  if (!activity && !problems) {
    return res.status(400).json({ error: "Please provide either activity or problems logged." });
  }

  if (ai) {
    try {
      const prompt = `You are "VitaSync", a smart personal health assistant helping patients manage chronic conditions.
A patient has logged their daily activity and problems:
- Daily Activity: ${activity || "Not logged"}
- Problems & Symptoms: ${problems || "Not logged"}

Provide a highly polished, professional, encouraging analysis with actionable advice.
Instructions:
1. Provide a brief analysis of what might be happening (clearly stating this is educational advice, not a doctor prescription).
2. Recommend **3 specific natural home ingredient remedies** utilizing simple household items (like ginger, cumin/zeera, turmeric, fennel seeds, warm water) to alleviate symptoms safely.
3. Suggest 1 or 2 lifestyle adjustments (hydration, posture, light stretching).
4. Highlight any warning signs where they should immediately contact a doctor.

Format your response in neat, beautiful Markdown. Keep paragraphs elegant and lists scannable.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
      });

      return res.json({ analysis: response.text });
    } catch (apiErr) {
      console.error("Gemini Symptoms Analysis error:", apiErr);
    }
  }

  // Fallback
  const fallbackAdvice = fallbackAnalyzeSymptoms(activity || '', problems || '');
  res.json({
    analysis: `### VitaSync System Analysis (Educational Mode)

Thank you for logging your status. Here is our custom automated analysis based on your input:

${fallbackAdvice}

---
*Disclaimer: This automatic suggestion is for educational and wellness support. If symptoms persist or worsen, please consult with your healthcare provider immediately or write to your linked Doctor in the platform.*`
  });
});

// 3. USERS MANAGEMENT
app.get('/api/users', (req, res) => {
  res.json(usersState);
});

app.post('/api/users/update', (req, res) => {
  const updatedProfile: UserProfile = req.body;
  const index = usersState.findIndex(u => u.id === updatedProfile.id || u.email === updatedProfile.email);
  if (index !== -1) {
    usersState[index] = { ...usersState[index], ...updatedProfile };
    res.json({ success: true, profile: usersState[index] });
  } else {
    // Register as new
    const newProfile = { ...updatedProfile, id: `usr-${Date.now()}` };
    usersState.push(newProfile);
    res.json({ success: true, profile: newProfile });
  }
});

// 4. PATIENT LOGS / DOCTOR ADVICE
app.get('/api/logs', (req, res) => {
  res.json(logsState);
});

app.post('/api/logs', (req, res) => {
  const { patientId, patientName, patientAge, date, activity, problems, solution } = req.body;
  const newLog: PatientLog = {
    id: `log-${Date.now()}`,
    patientId,
    patientName,
    patientAge: patientAge ? parseInt(patientAge) : undefined,
    date: date || new Date().toISOString().split('T')[0],
    activity,
    problems,
    solution: solution || fallbackAnalyzeSymptoms(activity, problems),
    dateCreated: new Date().toISOString()
  };
  logsState.unshift(newLog);
  res.json({ success: true, log: newLog });
});

app.post('/api/logs/:id/advice', (req, res) => {
  const { id } = req.params;
  const { doctorAdvice, doctorName } = req.body;
  const log = logsState.find(l => l.id === id);
  if (log) {
    log.doctorAdvice = doctorAdvice;
    log.doctorName = doctorName;
    res.json({ success: true, log });
  } else {
    res.status(404).json({ error: "Log entry not found" });
  }
});

// 5. MEDICINE & FOOD ORDERS
app.get('/api/orders', (req, res) => {
  res.json(ordersState);
});

app.post('/api/orders', (req, res) => {
  const { patientId, patientName, patientPhone, patientAddress, storeId, storeName, items, total } = req.body;
  const newOrder: Order = {
    id: `ord-${Math.floor(100 + Math.random() * 900)}`,
    patientId,
    patientName,
    patientPhone,
    patientAddress,
    storeId,
    storeName,
    items,
    status: 'pending',
    total,
    estimatedTime: '30-45 mins',
    dateCreated: new Date().toISOString()
  };
  ordersState.unshift(newOrder);
  res.json({ success: true, order: newOrder });
});

app.put('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const { status, deliveryDetails, estimatedTime } = req.body;
  const order = ordersState.find(o => o.id === id);
  if (order) {
    if (status) order.status = status;
    if (deliveryDetails) order.deliveryDetails = deliveryDetails;
    if (estimatedTime) order.estimatedTime = estimatedTime;
    res.json({ success: true, order });
  } else {
    res.status(404).json({ error: "Order not found" });
  }
});

// 6. PHARMACIES
app.get('/api/pharmacies', (req, res) => {
  res.json(PHARMACIES);
});

// ---------------- VITE MIDDLEWARE AND STATIC SERVING ----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`VitaSync server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
