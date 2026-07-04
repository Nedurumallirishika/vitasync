import { Disease, HealthTip, PharmacyStore } from './types';

export const DISEASES: Disease[] = [
  {
    id: 'hypertension',
    name: 'Hypertension (High Blood Pressure)',
    category: 'Cardiovascular',
    overview: 'Hypertension is a chronic medical condition where the force of the blood against your artery walls is consistently too high. Over time, this extra pressure can damage your blood vessels and lead to heart disease, stroke, or kidney damage.',
    symptoms: ['Often asymptomatic (the "silent killer")', 'Headaches (especially in the morning)', 'Dizziness or lightheadedness', 'Shortness of breath', 'Chest pain'],
    medicationImportance: 'Daily blood pressure medication (antihypertensives) relaxes blood vessels, reduces workload on the heart, and is crucial to prevent life-threatening complications like heart attacks and strokes.',
    medications: ['ACE inhibitors (Lisinopril)', 'Beta-blockers (Metoprolol)', 'Calcium channel blockers (Amlodipine)', 'Diuretics (Hydrochlorothiazide)'],
    backgroundImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    accentColor: '#3b82f6', // Blue
    iconName: 'HeartPulse',
    meals: {
      morning: {
        title: 'Oatmeal with Flaxseeds & Berries',
        desc: 'Rich in potassium and magnesium which naturally lower blood pressure.',
        ingredients: ['Rolled oats', 'Blueberries', 'Flaxseeds', 'Almond milk']
      },
      afternoon: {
        title: 'Quinoa Salad with Grilled Salmon',
        desc: 'High in Omega-3 fatty acids and heart-healthy potassium.',
        ingredients: ['Salmon', 'Quinoa', 'Spinach', 'Olive oil', 'Lemon juice']
      },
      evening: {
        title: 'Beetroot & Cucumber Juice',
        desc: 'Beets contain natural nitrates that dilate blood vessels and reduce pressure.',
        ingredients: ['Beetroot', 'Cucumber', 'Mint', 'Ginger']
      },
      night: {
        title: 'Baked Garlic Chicken with Broccoli',
        desc: 'Low-sodium, nutrient-dense garlic helps improve arterial elasticity.',
        ingredients: ['Chicken breast', 'Garlic', 'Broccoli', 'Brown rice', 'Herbs']
      }
    }
  },
  {
    id: 'diabetes',
    name: 'Diabetes (Type 1 & Type 2)',
    category: 'Metabolic',
    overview: 'Diabetes is a chronic condition that affects how your body turns food into energy. In Type 1, the body doesn\'t make insulin. In Type 2, the body doesn\'t use insulin well. Both lead to elevated blood glucose levels.',
    symptoms: ['Increased thirst and frequent urination', 'Extreme hunger and unexplained weight loss', 'Fatigue', 'Blurry vision', 'Slow-healing sores'],
    medicationImportance: 'Daily insulin injections (Type 1) or oral medications (Type 2) are absolutely essential to regulate glucose metabolism, prevent hyper/hypoglycemia, and avoid nerve, kidney, and eye damage.',
    medications: ['Insulin (Lantus, Humalog)', 'Metformin', 'SGLT2 inhibitors (Jardiance)', 'GLP-1 agonists (Ozempic)'],
    backgroundImage: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=800&q=80',
    accentColor: '#10b981', // Emerald
    iconName: 'Activity',
    meals: {
      morning: {
        title: 'Chia Seed Pudding & Avocado Toast',
        desc: 'Low-glycemic breakfast rich in healthy fats and fiber to stabilize glucose.',
        ingredients: ['Chia seeds', 'Coconut milk', 'Avocado', 'Whole wheat toast']
      },
      afternoon: {
        title: 'Tofu & Mixed Green Salad',
        desc: 'Packed with proteins and slow-digesting complex carbohydrates.',
        ingredients: ['Tofu', 'Mixed greens', 'Walnuts', 'Vinaigrette dressing']
      },
      evening: {
        title: 'Spiced Pumpkin Seeds & Almonds',
        desc: 'High in magnesium and protein to prevent afternoon sugar crashes.',
        ingredients: ['Raw pumpkin seeds', 'Almonds', 'Cinnamon']
      },
      night: {
        title: 'Grilled Lemon Herb Fish with Asparagus',
        desc: 'High-protein, minimal-carb meal to keep overnight blood sugar steady.',
        ingredients: ['Cod/Sea bass', 'Asparagus', 'Lemon', 'Cauliflower rice']
      }
    }
  },
  {
    id: 'hypothyroidism',
    name: 'Hypothyroidism',
    category: 'Endocrine',
    overview: 'Hypothyroidism occurs when the thyroid gland does not produce enough thyroid hormones. This slows down your body\'s metabolism, leading to fatigue, weight gain, and general sluggishness.',
    symptoms: ['Fatigue and lethargy', 'Unexplained weight gain', 'Cold sensitivity', 'Dry skin and thinning hair', 'Muscle weakness'],
    medicationImportance: 'Daily levothyroxine restores thyroid hormone levels to normal, restoring metabolic rate, energy levels, and vital body functions.',
    medications: ['Levothyroxine (Synthroid)', 'Liothyronine (Cytomel)'],
    backgroundImage: 'https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?auto=format&fit=crop&w=800&q=80',
    accentColor: '#8b5cf6', // Violet
    iconName: 'Layers',
    meals: {
      morning: {
        title: 'Egg & Spinach Scramble',
        desc: 'Provides iodine, selenium, and tyrosine which support thyroid hormone synthesis.',
        ingredients: ['Eggs', 'Baby spinach', 'Mushrooms', 'Coconut oil']
      },
      afternoon: {
        title: 'Baked Cod with Roasted Sweet Potato',
        desc: 'Fish is an excellent source of thyroid-essential iodine and selenium.',
        ingredients: ['Cod fillet', 'Sweet potato', 'Olive oil', 'Zucchini']
      },
      evening: {
        title: 'Brazil Nut & Berry Snack',
        desc: 'Just one Brazil nut provides over 100% of your daily selenium requirement.',
        ingredients: ['Brazil nuts', 'Blackberries', 'Raspberries']
      },
      night: {
        title: 'Warm Turkey Breast & Quinoa',
        desc: 'Tyrosine-rich protein combined with clean minerals for evening hormonal recovery.',
        ingredients: ['Turkey breast', 'Quinoa', 'Steamed carrots', 'Parsley']
      }
    }
  },
  {
    id: 'hyperthyroidism',
    name: 'Hyperthyroidism',
    category: 'Endocrine',
    overview: 'Hyperthyroidism is a condition where the thyroid gland produces an excess of thyroid hormones, causing the body\'s metabolic processes to accelerate rapidly, leading to fast heart rates and weight loss.',
    symptoms: ['Rapid weight loss', 'Rapid or irregular heartbeat', 'Nervousness, anxiety, or irritability', 'Tremors in hands', 'Increased sweating'],
    medicationImportance: 'Daily antithyroid drugs inhibit the thyroid gland from synthesizing excess hormones, protecting the heart and preventing a thyroid storm.',
    medications: ['Methimazole (Tapazole)', 'Propylthiouracil (PTU)'],
    backgroundImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    accentColor: '#ec4899', // Pink
    iconName: 'Flame',
    meals: {
      morning: {
        title: 'Cruciferous Greens Smoothie',
        desc: 'Cruciferous greens contain natural goitrogens that help reduce thyroid overactivity.',
        ingredients: ['Kale', 'Pear', 'Almond butter', 'Unsweetened oat milk']
      },
      afternoon: {
        title: 'Tempeh Stir-fry with Broccoli & Cabbage',
        desc: 'Rich in compounds that naturally slow thyroid hormone synthesis.',
        ingredients: ['Tempeh', 'Broccoli', 'Cabbage', 'Sesame seeds', 'Brown rice']
      },
      evening: {
        title: 'Chilled Coconut Yogurt with Chia',
        desc: 'Calming fats and minerals to soothe high metabolism.',
        ingredients: ['Coconut milk yogurt', 'Chia seeds', 'Sliced strawberries']
      },
      night: {
        title: 'Baked Chicken Breast with Roasted Brussels Sprouts',
        desc: 'Brussels sprouts are strong natural thyroid down-regulators.',
        ingredients: ['Chicken breast', 'Brussels sprouts', 'Olive oil', 'Thyme']
      }
    }
  },
  {
    id: 'asthma',
    name: 'Asthma (Moderate to Severe)',
    category: 'Respiratory',
    overview: 'Asthma is a chronic disease of the airways characterized by hyper-responsiveness, inflammation, and narrowing of the bronchial tubes, making breathing difficult.',
    symptoms: ['Wheezing', 'Shortness of breath', 'Chest tightness', 'Coughing (particularly at night or during exercise)'],
    medicationImportance: 'Daily controller inhalers (corticosteroids) reduce underlying bronchial airway inflammation, preventing sudden and life-threatening acute asthma attacks.',
    medications: ['Inhaled corticosteroids (Fluticasone)', 'Long-acting beta-agonists (Salmeterol)', 'Combination (Symbicort, Advair)'],
    backgroundImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    accentColor: '#06b6d4', // Cyan
    iconName: 'Wind',
    meals: {
      morning: {
        title: 'Ginger-Turmeric Smoothie',
        desc: 'Powerful anti-inflammatory ingredients to calm airway tissue.',
        ingredients: ['Ginger root', 'Turmeric', 'Banana', 'Pineapple', 'Coconut water']
      },
      afternoon: {
        title: 'Mackerel & Leafy Spinach Salad',
        desc: 'Rich in vitamin D and Omega-3s, which are shown to reduce asthma severity.',
        ingredients: ['Mackerel', 'Spinach', 'Cherry tomatoes', 'Avocado oil']
      },
      evening: {
        title: 'Warm Honey & Ginger Tea',
        desc: 'Naturally dilates bronchi and calms coughing reflexes.',
        ingredients: ['Fresh ginger', 'Raw honey', 'Warm water']
      },
      night: {
        title: 'Lentil & Vegetable Soup',
        desc: 'High in antioxidants and magnesium to relax the airways.',
        ingredients: ['Red lentils', 'Carrots', 'Celery', 'Garlic', 'Spinach broth']
      }
    }
  },
  {
    id: 'copd',
    name: 'COPD (Chronic Obstructive Pulmonary Disease)',
    category: 'Respiratory',
    overview: 'COPD is an umbrella term for progressive lung diseases, including emphysema and chronic bronchitis, characterized by restricted airflow and severe breathing difficulty.',
    symptoms: ['Chronic cough with mucus', 'Shortness of breath with mild exertion', 'Frequent respiratory infections', 'Lack of energy'],
    medicationImportance: 'Daily bronchodilators and anti-inflammatories maintain maximum lung airway openings, decrease flare-ups, and slow deterioration.',
    medications: ['Tiotropium (Spiriva)', 'Ipratropium (Atrovent)', 'Budosenide (Symbicort)'],
    backgroundImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    accentColor: '#14b8a6', // Teal
    iconName: 'ShieldAlert',
    meals: {
      morning: {
        title: 'High-Calorie Nut Butter Toast',
        desc: 'COPD increases breathing energy needs; healthy fats provide efficient fuel.',
        ingredients: ['Almond butter', 'Whole-grain bread', 'Hemp seeds']
      },
      afternoon: {
        title: 'Avocado, Walnut & Salmon Wrap',
        desc: 'Higher fat, lower carb diets produce less CO2, making breathing easier.',
        ingredients: ['Salmon', 'Avocado', 'Walnuts', 'Spinach wrap']
      },
      evening: {
        title: 'Warm Bone Broth',
        desc: 'Soothing hydration that thins mucus and supports lung immunity.',
        ingredients: ['Organic bone broth', 'Parsley', 'Salt', 'Black pepper']
      },
      night: {
        title: 'Braised Beef with Broccoli & Garlic',
        desc: 'High in iron and protein to combat muscle wasting associated with COPD.',
        ingredients: ['Beef chunks', 'Broccoli', 'Carrots', 'Olive oil', 'Garlic']
      }
    }
  },
  {
    id: 'hiv_aids',
    name: 'HIV/AIDS',
    category: 'Immunological',
    overview: 'HIV targets and weakens the immune system (specifically CD4 cells), making the body highly vulnerable to opportunistic infections. AIDS is the advanced stage of the infection.',
    symptoms: ['Rapid weight loss', 'Recurring fever or night sweats', 'Extreme unexplained tiredness', 'Prolonged swelling of lymph glands'],
    medicationImportance: 'Daily Antiretroviral Therapy (ART) suppresses the virus to undetectable levels, allowing the immune system to rebuild and stopping transmission.',
    medications: ['Biktarvy', 'Triumeq', 'Dovato', 'Truvada'],
    backgroundImage: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80',
    accentColor: '#ef4444', // Red
    iconName: 'Shield',
    meals: {
      morning: {
        title: 'Probiotic Kefir & Berry Bowl',
        desc: 'Supports gut-associated lymphatic tissue where much immune recovery occurs.',
        ingredients: ['Kefir', 'Blueberries', 'Pecan nuts', 'Pumpkin seeds']
      },
      afternoon: {
        title: 'Baked Chicken & Sweet Potato Mash',
        desc: 'Provides vitamin A and high protein to maintain lean muscle mass.',
        ingredients: ['Chicken breast', 'Sweet potato', 'Olive oil', 'Green peas']
      },
      evening: {
        title: 'Matcha Green Tea & Sliced Apple',
        desc: 'Matcha is loaded with immunoprotective polyphenols.',
        ingredients: ['Ceremonial matcha', 'Hot water', 'Green apple']
      },
      night: {
        title: 'Sardines or Salmon on Lentils',
        desc: 'Rich in zinc and omega-3 to fight systemic chronic inflammation.',
        ingredients: ['Sardines/Salmon', 'Brown lentils', 'Spinach', 'Lemon zest']
      }
    }
  },
  {
    id: 'epilepsy',
    name: 'Epilepsy',
    category: 'Neurological',
    overview: 'Epilepsy is a central nervous system disorder in which brain activity becomes abnormal, causing seizures or periods of unusual behavior, sensations, and loss of awareness.',
    symptoms: ['Temporary confusion', 'Staring spell', 'Uncontrollable jerking movements', 'Loss of consciousness'],
    medicationImportance: 'Daily Antiepileptic Drugs (AEDs) stabilize neurotransmitter activity in the brain to prevent electrical surges, suppressing debilitating seizures.',
    medications: ['Levetiracetam (Keppra)', 'Lamotrigine (Lamictal)', 'Sodium Valproate (Depakote)'],
    backgroundImage: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=800&q=80',
    accentColor: '#f59e0b', // Amber
    iconName: 'Zap',
    meals: {
      morning: {
        title: 'Keto Egg & Bacon Muffin',
        desc: 'Mild ketogenic diets stabilize neuronal membranes and prevent seizures.',
        ingredients: ['Eggs', 'Bacon', 'Cheddar cheese', 'Spinach']
      },
      afternoon: {
        title: 'Avocado, Chicken & Olive Salad',
        desc: 'High in clean fats, which are the brain\'s preferred smooth-burning fuel.',
        ingredients: ['Grilled chicken', 'Avocado', 'Olive oil', 'Leafy greens']
      },
      evening: {
        title: 'Coconut MCT Oil Cocoa',
        desc: 'MCT oil goes straight to the liver to make ketone bodies for brain stability.',
        ingredients: ['Hot water', 'MCT oil', 'Raw cacao powder', 'Stevia']
      },
      night: {
        title: 'Baked Salmon with Asparagus in Butter',
        desc: 'Super high in DHA, which is essential for healthy nerve impulse conduction.',
        ingredients: ['Salmon', 'Asparagus', 'Butter', 'Lemon slice']
      }
    }
  },
  {
    id: 'mental_health',
    name: 'Depression / Anxiety',
    category: 'Psychiatric',
    overview: 'Depression and Anxiety are widespread, serious mood disorders affecting feelings, thoughts, and daily functioning, often linked to neurochemical imbalances.',
    symptoms: ['Persistent sad, anxious, or empty mood', 'Irritability or restlessness', 'Loss of interest in hobbies', 'Difficulty sleeping'],
    medicationImportance: 'Daily antidepressants (SSRIs/SNRIs) adjust synaptic neurotransmitter levels (serotonin, norepinephrine) to restore emotional balance.',
    medications: ['Sertraline (Zoloft)', 'Escitalopram (Lexapro)', 'Duloxetine (Cymbalta)'],
    backgroundImage: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80',
    accentColor: '#6366f1', // Indigo
    iconName: 'Brain',
    meals: {
      morning: {
        title: 'Saffron & Warm Milk Oatmeal',
        desc: 'Saffron has clinical evidence for mood elevation and neuroprotection.',
        ingredients: ['Oats', 'Milk', 'Saffron strands', 'Walnuts']
      },
      afternoon: {
        title: 'Turkey, Spinach & Avocado Wrap',
        desc: 'Turkey is packed with L-Tryptophan, the direct precursor to serotonin.',
        ingredients: ['Sliced turkey', 'Spinach', 'Avocado', 'Flour tortilla']
      },
      evening: {
        title: 'Chamomile & Lavender Infusion',
        desc: 'Calms the central nervous system, relieving physical anxiety.',
        ingredients: ['Chamomile buds', 'Lavender', 'Warm water']
      },
      night: {
        title: 'Grilled Tuna Steak with Asparagus',
        desc: 'Tuna is exceptionally rich in B vitamins and omega-3s for brain cell health.',
        ingredients: ['Tuna steak', 'Asparagus', 'Olive oil', 'Sesame seeds']
      }
    }
  },
  {
    id: 'bipolar',
    name: 'Bipolar Disorder',
    category: 'Psychiatric',
    overview: 'Bipolar Disorder is characterized by severe shifts in mood, energy, activity levels, and concentration, fluctuating between manic episodes and depressive states.',
    symptoms: ['Periods of extreme high energy/mania', 'Deep depressive slumps', 'Impulsive behavior', 'Sleep disturbances'],
    medicationImportance: 'Daily mood stabilizers and antipsychotics flatten emotional peaks and valleys, allowing the patient to maintain a stable, functional life.',
    medications: ['Lithium Carbonate', 'Valproate (Depakote)', 'Quetiapine (Seroquel)', 'Aripiprazole (Abilify)'],
    backgroundImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    accentColor: '#f43f5e', // Rose
    iconName: 'Scaling',
    meals: {
      morning: {
        title: 'Yogurt with Pumpkin Seeds & Flax',
        desc: 'High in magnesium to assist neurological signaling pathways.',
        ingredients: ['Plain Greek yogurt', 'Pumpkin seeds', 'Flaxseed oil', 'Berries']
      },
      afternoon: {
        title: 'Sardines on Quinoa & Spinach',
        desc: 'Omega-3 fatty acids stabilize cellular membranes in brain neurons.',
        ingredients: ['Sardines', 'Quinoa', 'Steamed spinach', 'Olive oil']
      },
      evening: {
        title: 'Tulsi (Holy Basil) Tea',
        desc: 'An adaptogenic herb that helps buffer cortisol and chemical stress.',
        ingredients: ['Tulsi leaves', 'Hot water', 'Slice of lemon']
      },
      night: {
        title: 'Roasted Chicken with Broccoli & Olive Dressing',
        desc: 'Rich in amino acids that regulate vital mood neurotransmitters.',
        ingredients: ['Chicken thigh', 'Broccoli', 'Cold-pressed olive oil', 'Rosemary']
      }
    }
  },
  {
    id: 'schizophrenia',
    name: 'Schizophrenia',
    category: 'Psychiatric',
    overview: 'Schizophrenia is a severe, chronic brain disorder in which people interpret reality abnormally, leading to hallucinations, delusions, and disordered thinking.',
    symptoms: ['Hallucinations (hearing voices)', 'Delusions (fixed false beliefs)', 'Disorganized thinking and speech', 'Social withdrawal'],
    medicationImportance: 'Daily antipsychotics block dopamine receptors to eliminate psychotic symptoms, allowing clear thinking and functionality.',
    medications: ['Risperidone (Risperdal)', 'Olanzapine (Zyprexa)', 'Aripiprazole (Abilify)'],
    backgroundImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    accentColor: '#a855f7', // Purple
    iconName: 'EyeOff',
    meals: {
      morning: {
        title: 'Flax-Rich Almond Butter Porridge',
        desc: 'High-fat, rich in anti-inflammatories to shield brain cells.',
        ingredients: ['Oat bran', 'Almond butter', 'Ground flaxseeds', 'Nut milk']
      },
      afternoon: {
        title: 'Steamed Trout with Sauteed Chard',
        desc: 'Provides vital neuro-nutrients including vitamin B12 and high zinc.',
        ingredients: ['Rainbow trout', 'Swiss chard', 'Garlic', 'Olive oil']
      },
      evening: {
        title: 'Warm Chamomile & Ashwagandha Milk',
        desc: 'Ashwagandha aids in keeping adrenal pathways calm and grounded.',
        ingredients: ['Almond milk', 'Ashwagandha powder', 'Chamomile bag']
      },
      night: {
        title: 'Slow-Cooked Lentil & Lamb Stew',
        desc: 'L-tryptophan and zinc rich, keeping neurotransmitter levels steady.',
        ingredients: ['Lamb chunks', 'Brown lentils', 'Carrots', 'Bone stock']
      }
    }
  },
  {
    id: 'parkinsons',
    name: 'Parkinson’s Disease',
    category: 'Neurological',
    overview: 'Parkinson\'s is a progressive neurodegenerative disorder that mainly affects motor neurons in the brain, resulting from a drop in dopamine production.',
    symptoms: ['Tremor (resting)', 'Stiffness and rigidity', 'Slowness of movement (bradykinesia)', 'Impaired balance'],
    medicationImportance: 'Daily dopamine agonists and Levodopa supplement the brain\'s dopamine levels, preserving basic movement and coordination.',
    medications: ['Levodopa-Carbidopa (Sinemet)', 'Pramipexole (Mirapex)', 'Rasagiline (Azilect)'],
    backgroundImage: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80',
    accentColor: '#4f46e5', // Indigo
    iconName: 'UserCheck',
    meals: {
      morning: {
        title: 'Berries & Coconut Yogurt',
        desc: 'Extremely high in antioxidants to fight brain-cell oxidation.',
        ingredients: ['Blueberries', 'Pomegranate seeds', 'Coconut yogurt', 'Walnuts']
      },
      afternoon: {
        title: 'Salmon Salad with Olive Oil (Low Protein)',
        desc: 'Protein can block Levodopa absorption; keep midday protein light and focus on healthy fats.',
        ingredients: ['Baked Salmon', 'Arugula', 'Avocado', 'Lemon-olive oil']
      },
      evening: {
        title: 'Warm Turmeric Latte',
        desc: 'Curcumin protects brain cells from degenerative breakdown.',
        ingredients: ['Turmeric powder', 'Black pepper (for absorption)', 'Almond milk', 'Cinnamon']
      },
      night: {
        title: 'High-Protein Roasted Chicken with Asparagus',
        desc: 'Reserve major protein for dinner so it doesn\'t interfere with daytime levodopa.',
        ingredients: ['Roasted chicken', 'Asparagus', 'Baked potato with butter']
      }
    }
  },
  {
    id: 'rheumatoid_arthritis',
    name: 'Rheumatoid Arthritis / Autoimmune',
    category: 'Autoimmune',
    overview: 'Rheumatoid Arthritis is a chronic inflammatory disorder where your immune system mistakenly attacks your body\'s own joint tissues, causing painful swelling.',
    symptoms: ['Tender, warm, swollen joints', 'Joint stiffness (worse in the morning)', 'Fatigue, fever, and loss of appetite'],
    medicationImportance: 'Daily immunosuppressants and DMARDs calm down the hyperactive immune system, preventing irreversible joint destruction.',
    medications: ['Methotrexate', 'Sulfasalazine', 'Adalimumab (Humira)', 'Prednisone'],
    backgroundImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    accentColor: '#10b981', // Emerald
    iconName: 'Activity',
    meals: {
      morning: {
        title: 'Anti-inflammatory Turmeric Ginger Oats',
        desc: 'Ginger and turmeric directly inhibit inflammatory cytokines.',
        ingredients: ['Oats', 'Ground ginger', 'Turmeric', 'Honey', 'Almond milk']
      },
      afternoon: {
        title: 'Mediterranean Tuna & Olive Salad',
        desc: 'Rich in polyphenols and monounsaturated fats that quiet auto-immune actions.',
        ingredients: ['Canned tuna', 'Kalamata olives', 'Tomatoes', 'Olive oil', 'Mixed baby greens']
      },
      evening: {
        title: 'Celery & Parsley Green Juice',
        desc: 'Highly alkalizing, rich in luteolin which calms inflammation.',
        ingredients: ['Celery stalks', 'Fresh parsley', 'Cucumber', 'Lemon']
      },
      night: {
        title: 'Baked Cod with Roasted Sweet Potato & Garlic',
        desc: 'Low-inflammatory protein and antioxidant carbs to rebuild tissues overnight.',
        ingredients: ['Cod fillet', 'Sweet potato', 'Broccoli', 'Garlic cloves', 'Olive oil']
      }
    }
  },
  {
    id: 'gerd',
    name: 'Gastroesophageal Reflux Disease (GERD)',
    category: 'Gastrointestinal',
    overview: 'GERD is a digestive disorder where stomach acid or bile frequently flows back into the food pipe, irritating the sensitive lining of your esophagus.',
    symptoms: ['Acid reflux and heartburn', 'Chest pain', 'Difficulty swallowing (dysphagia)', 'Regurgitation of food'],
    medicationImportance: 'Daily acid reducers (PPIs/H2 blockers) lower stomach acid production, allowing the esophageal lining to heal and preventing ulcers.',
    medications: ['Omeprazole (Prilosec)', 'Pantoprazole (Protonix)', 'Famotidine (Pepcid)'],
    backgroundImage: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
    accentColor: '#eab308', // Yellow
    iconName: 'Utensils',
    meals: {
      morning: {
        title: 'Soothing Banana Oatmeal',
        desc: 'Highly alkaline banana and soothing oats coat the stomach lining.',
        ingredients: ['Oatmeal', 'Ripe banana', 'Almond milk (low fat)']
      },
      afternoon: {
        title: 'Plain Chicken Salad (No Acid/No Spice)',
        desc: 'Low-fat protein prevents the lower esophageal sphincter from relaxing.',
        ingredients: ['Shredded chicken', 'Cucumber', 'Celery', 'Light olive oil dressing (no lemon)']
      },
      evening: {
        title: 'Alkaline Green Juice',
        desc: 'Hydrates and neutralizes stomach acid naturally.',
        ingredients: ['Spinach', 'Celery', 'Apple (non-citrus)', 'Water']
      },
      night: {
        title: 'Baked Turkey Breast with Zucchini & Jasmine Rice',
        desc: 'Non-triggering, highly digestible proteins and grains.',
        ingredients: ['Turkey breast', 'Zucchini', 'Jasmine rice', 'Pinch of sea salt']
      }
    }
  },
  {
    id: 'ckd',
    name: 'Chronic Kidney Disease (CKD)',
    category: 'Renal',
    overview: 'CKD involves a gradual loss of kidney function. When kidneys are damaged, they can\'t filter waste and excess fluids from your blood effectively.',
    symptoms: ['Nausea and vomiting', 'Loss of appetite', 'Fatigue and weakness', 'Changes in urine output', 'Swelling of feet and ankles'],
    medicationImportance: 'Daily medication manages blood pressure, fluid retention, phosphorus, and calcium levels, preventing progressive kidney failure.',
    medications: ['Lisinopril (ACE inhibitor)', 'Furosemide (Lasix)', 'Sevelamer (Renvela)', 'Calcitriol'],
    backgroundImage: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80',
    accentColor: '#14b8a6', // Teal
    iconName: 'Droplet',
    meals: {
      morning: {
        title: 'Egg White Scramble with White Toast',
        desc: 'Low-phosphorus, high-quality protein appropriate for kidney health.',
        ingredients: ['Egg whites', 'Bell peppers (low-potassium)', 'White bread toast', 'Olive oil']
      },
      afternoon: {
        title: 'Roasted Chicken Breast & Cauliflower Rice',
        desc: 'Cauliflower is a perfect low-potassium substitute for potatoes or grains.',
        ingredients: ['Chicken breast', 'Cauliflower rice', 'Steamed green beans', 'Olive oil']
      },
      evening: {
        title: 'Fresh Berries Bowl',
        desc: 'Blueberries and raspberries are low in potassium and loaded with kidney-safe antioxidants.',
        ingredients: ['Blueberries', 'Strawberries', 'Raspberries']
      },
      night: {
        title: 'Baked Whitefish with White Rice',
        desc: 'Easily digestible protein low in phosphorus and potassium.',
        ingredients: ['Cod/Haddock', 'White jasmine rice', 'Steamed zucchini (peeled)']
      }
    }
  },
  {
    id: 'cholesterol',
    name: 'High Cholesterol (Hyperlipidemia)',
    category: 'Metabolic',
    overview: 'Hyperlipidemia is characterized by abnormally elevated levels of lipids (fats) in the blood. This leads to plaque buildup in arteries, narrow blood channels, and heart disease.',
    symptoms: ['Usually asymptomatic', 'Discovered during blood screening', 'Can lead to sudden chest pains or heart issues'],
    medicationImportance: 'Daily statins inhibit the liver enzyme that makes cholesterol, sweeping dangerous LDL blockages from your vascular system.',
    medications: ['Atorvastatin (Lipitor)', 'Rosuvastatin (Crestor)', 'Simvastatin (Zocor)', 'Ezetimibe (Zetia)'],
    backgroundImage: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80',
    accentColor: '#2563eb', // Indigo-blue
    iconName: 'TrendingDown',
    meals: {
      morning: {
        title: 'Apple-Cinnamon Oatmeal with Walnuts',
        desc: 'Soluble fiber acts like a sponge, binding cholesterol in the gut and dragging it out.',
        ingredients: ['Rolled oats', 'Fresh apple slices', 'Walnuts', 'Cinnamon']
      },
      afternoon: {
        title: 'Garbanzo Bean & Salmon Salad',
        desc: 'Legumes and Omega-3 oils work together to significantly raise healthy HDL levels.',
        ingredients: ['Salmon', 'Chickpeas', 'Cherry tomatoes', 'Cucumber', 'Olive oil']
      },
      evening: {
        title: 'Roasted Almonds & Pumpkin Seeds',
        desc: 'Contains plant sterols that actively block cholesterol absorption.',
        ingredients: ['Almonds', 'Pumpkin seeds', 'Sunflower seeds']
      },
      night: {
        title: 'Lentil Curry with Brown Rice & Garlic',
        desc: 'Fiber-rich lentils paired with garlic, which is a natural liver regulator.',
        ingredients: ['Brown lentils', 'Curry spices', 'Garlic', 'Spinach', 'Brown rice']
      }
    }
  },
  {
    id: 'tuberculosis',
    name: 'Tuberculosis (Active Treatment Phase)',
    category: 'Infectious',
    overview: 'Tuberculosis is a serious infectious bacterial disease that mainly affects your lungs, spreading from person to person through microscopic droplets in the air.',
    symptoms: ['Coughing that lasts three or more weeks', 'Coughing up blood', 'Chest pain', 'Unintentional weight loss and night sweats'],
    medicationImportance: 'Daily intensive multi-drug therapy is critical for 6–12 months to completely eradicate the resilient bacteria and prevent drug-resistant strains.',
    medications: ['Isoniazid', 'Rifampin', 'Ethambutol', 'Pyrazinamide'],
    backgroundImage: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=800&q=80',
    accentColor: '#ea580c', // Orange-red
    iconName: 'AlertTriangle',
    meals: {
      morning: {
        title: 'Scrambled Eggs with Buttered Whole Grain Toast',
        desc: 'Extremely high calorie and protein needs during infection recovery.',
        ingredients: ['Eggs', 'Butter', 'Whole wheat toast', 'Avocado']
      },
      afternoon: {
        title: 'Thick Lamb/Beef Soup with Carrots',
        desc: 'Nutrient-rich meat broth packed with vitamins to repair tissue.',
        ingredients: ['Beef shank', 'Carrots', 'Potatoes', 'Bone broth']
      },
      evening: {
        title: 'High-Fat Peanut Butter Banana Shake',
        desc: 'Caloric density is key to reversing the severe wasting syndrome of TB.',
        ingredients: ['Milk', 'Peanut butter', 'Banana', 'Honey']
      },
      night: {
        title: 'Roasted Chicken Leg with Sweet Potatoes',
        desc: 'Provides vitamin A and high protein to boost lung cell repair and immunity.',
        ingredients: ['Chicken leg quarter', 'Sweet potatoes', 'Steamed peas']
      }
    }
  },
  {
    id: 'heart_failure',
    name: 'Heart Failure',
    category: 'Cardiovascular',
    overview: 'Heart Failure means the heart muscle is too weak or stiff to pump blood efficiently. Fluids back up in the lungs and extremities as a result.',
    symptoms: ['Severe shortness of breath', 'Fatigue and physical weakness', 'Swelling (edema) in legs and ankles', 'Rapid or irregular heartbeat'],
    medicationImportance: 'Daily ACE inhibitors, beta-blockers, and diuretics reduce fluid buildup, protect heart muscle structure, and prevent sudden heart failure.',
    medications: ['Lisinopril', 'Carvedilol (Beta-blocker)', 'Furosemide (Lasix)', 'Entresto'],
    backgroundImage: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
    accentColor: '#be123c', // Deep crimson
    iconName: 'Heart',
    meals: {
      morning: {
        title: 'Greek Yogurt with Blueberries & Walnuts',
        desc: 'Zero-sodium breakfast rich in healthy probiotics and omega-3s.',
        ingredients: ['Greek yogurt (plain)', 'Blueberries', 'Walnuts']
      },
      afternoon: {
        title: 'Baked Cod with Quinoa & Steamed Asparagus',
        desc: 'High potassium (safe if kidneys are normal) helps expel fluid. Strictly zero salt.',
        ingredients: ['Cod fillet', 'Quinoa', 'Asparagus', 'Olive oil', 'Lemon']
      },
      evening: {
        title: 'Warm Ginger & Hibiscus Tea',
        desc: 'Hibiscus contains natural compounds that gently support fluid excretion.',
        ingredients: ['Dried hibiscus flowers', 'Fresh ginger slices', 'Water']
      },
      night: {
        title: 'Baked Chicken Breast with Sweet Potato',
        desc: 'Heart-healthy potassium-dense sweet potato combined with lean, salt-free protein.',
        ingredients: ['Chicken breast', 'Sweet potato', 'Broccoli', 'Garlic powder']
      }
    }
  },
  {
    id: 'transplant',
    name: 'Organ Transplant Recipients',
    category: 'Immunological',
    overview: 'After receiving a donor organ, your immune system recognizes it as foreign tissue. Continuous immune suppression is required to prevent organ rejection.',
    symptoms: ['Rejection can cause organ-specific failure', 'Fever, flu-like symptoms', 'Pain over transplant site'],
    medicationImportance: 'Daily life-long immunosuppressants are vital to paralyze the rejection response. Missing even one dose can trigger fatal organ rejection.',
    medications: ['Tacrolimus (Prograf)', 'Cyclosporine (Neoral)', 'Mycophenolate Mofetil (CellCept)'],
    backgroundImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    accentColor: '#0284c7', // Sky blue
    iconName: 'HeartHandshake',
    meals: {
      morning: {
        title: 'Cooked Oatmeal with Sliced Banana',
        desc: 'All foods must be meticulously cleaned and fully cooked to prevent infection.',
        ingredients: ['Oatmeal', 'Fully cooked banana (baked/microwaved)', 'Boiled milk']
      },
      afternoon: {
        title: 'Fully Cooked Chicken Breast & Steamed Carrots',
        desc: 'Absolutely no raw or undercooked items. High protein helps tissue healing.',
        ingredients: ['Well-done chicken breast', 'Thoroughly steamed carrots', 'White rice']
      },
      evening: {
        title: 'Hot Chamomile Tea & Baked Apples',
        desc: 'Sterile, heated snack with soothing fiber.',
        ingredients: ['Boiled apples with cinnamon', 'Steeped chamomile tea']
      },
      night: {
        title: 'Thoroughly Baked Salmon & Zucchini',
        desc: 'Healthy, fully-sterilized fats to protect arteries from immunosuppressant strain.',
        ingredients: ['Well-done salmon fillet', 'Steamed zucchini', 'Quinoa']
      }
    }
  },
  {
    id: 'cancer',
    name: 'Certain Cancers (Remission or Chronic)',
    category: 'Oncology',
    overview: 'Chronic cancers or cancers in long-term remission require persistent oral targeted therapies or maintenance medications to block growth signals and prevent recurrence.',
    symptoms: ['Fatigue and exhaustion', 'General body weakness', 'Anxiety about recurrence'],
    medicationImportance: 'Daily targeted therapies or hormone blockers cut off cancer fuel supplies, stopping tumors from replicating or returning.',
    medications: ['Imatinib (Gleevec)', 'Tamoxifen', 'Anastrozole (Arimidex)'],
    backgroundImage: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=800&q=80',
    accentColor: '#db2777', // Deep pink
    iconName: 'Sparkles',
    meals: {
      morning: {
        title: 'Antioxidant Triple-Berry Chia Smoothie',
        desc: 'Berry polyphenols and chia fiber guard cells from oxidative degradation.',
        ingredients: ['Blueberries', 'Raspberries', 'Chia seeds', 'Spinach', 'Almond milk']
      },
      afternoon: {
        title: 'Broccoli, Turmeric & Salmon Salad',
        desc: 'Cruciferous veggies contain sulforaphane, a potent cellular protective compound.',
        ingredients: ['Salmon', 'Broccoli sprouts', 'Steamed broccoli', 'Turmeric dressing']
      },
      evening: {
        title: 'Organic Green Tea with Lemon',
        desc: 'Epigallocatechin gallate (EGCG) in green tea aids cellular protection.',
        ingredients: ['Loose-leaf green tea', 'Fresh lemon juice', 'Warm water']
      },
      night: {
        title: 'Shiitake Mushroom & Lentil Soup',
        desc: 'Shiitake contains beta-glucans which actively bolster immune response.',
        ingredients: ['Shiitake mushrooms', 'Brown lentils', 'Garlic', 'Onion', 'Ginger broth']
      }
    }
  }
];

export const DAILY_TIPS: HealthTip[] = [
  {
    id: 'tip-1',
    tip: 'Drink warm water with roasted cumin (zeera) seeds in the morning.',
    ingredients: ['Water (1 glass)', 'Cumin seeds (1 tsp)'],
    instructions: 'Boil one teaspoon of cumin seeds in a glass of water for 5 minutes. Strain and drink warm on an empty stomach.',
    benefit: 'Aids digestion, boosts metabolism, and helps control blood sugar levels naturally.',
    category: 'Digestive & Metabolic'
  },
  {
    id: 'tip-2',
    tip: 'Take a spoonful of raw honey mixed with a pinch of turmeric at bedtime.',
    ingredients: ['Raw Honey (1 tsp)', 'Turmeric powder (1/4 tsp)'],
    instructions: 'Stir organic turmeric powder directly into honey. Consume slowly right before sleeping.',
    benefit: 'Works as a powerful natural antibiotic, soothing sore throat and boosting nighttime immunity.',
    category: 'Immunity'
  },
  {
    id: 'tip-3',
    tip: 'Soak 5 almonds overnight, peel them in the morning, and eat them.',
    ingredients: ['Almonds (5 pcs)', 'Water (for soaking)'],
    instructions: 'Soak almonds in water overnight. Peel off the brown skin in the morning and chew thoroughly.',
    benefit: 'Enhances cognitive memory, provides healthy fats, and maintains healthy cholesterol levels.',
    category: 'Cognitive & Cardiovascular'
  },
  {
    id: 'tip-4',
    tip: 'Inhale steam infused with fresh mint leaves and a drop of eucalyptus oil.',
    ingredients: ['Hot Water', 'Fresh Mint Leaves (handful)', 'Eucalyptus Oil (1 drop)'],
    instructions: 'Boil water in a pot, add mint and oil. Cover head with towel and inhale vapors for 5-10 minutes.',
    benefit: 'Instantly opens nasal passages, clears stubborn bronchial mucus, and eases asthmatic congestion.',
    category: 'Respiratory'
  },
  {
    id: 'tip-5',
    tip: 'Chew on a small slice of raw ginger with a sprinkle of rock salt before meals.',
    ingredients: ['Raw Ginger (small slice)', 'Rock Salt (pinch)'],
    instructions: 'Cut a thin slice of ginger, sprinkle a tiny pinch of rock salt, and chew it 15 minutes before lunch.',
    benefit: 'Triggers salivary enzymes, alleviates GERD symptoms, and prepares the stomach for digestion.',
    category: 'Digestive'
  }
];

export const PHARMACIES: PharmacyStore[] = [
  {
    id: 'pharm-1',
    name: 'SyncCare Medical & Healthy Foods',
    address: '450 Health Avenue, Suite A (0.8 miles away)',
    phone: '+1 (555) 123-4567',
    distance: '0.8 miles',
    rating: 4.8,
    catalog: [
      { id: 'med-liso', name: 'Lisinopril (10mg - 30 tablets)', type: 'medicine', price: 12.99, description: 'ACE inhibitor to manage blood pressure.', category: 'Hypertension', inStock: true },
      { id: 'med-metf', name: 'Metformin (500mg - 60 tablets)', type: 'medicine', price: 9.50, description: 'Oral hypoglycemic drug for blood glucose control.', category: 'Diabetes', inStock: true },
      { id: 'med-levo', name: 'Levothyroxine (75mcg - 30 tablets)', type: 'medicine', price: 15.00, description: 'Thyroid hormone replacement drug.', category: 'Hypothyroidism', inStock: true },
      { id: 'med-symb', name: 'Symbicort Inhaler (120 doses)', type: 'medicine', price: 85.00, description: 'Budesonide/formoterol combo bronchodilator.', category: 'Asthma/COPD', inStock: true },
      { id: 'food-oats', name: 'Organic Rolled Oats (1kg)', type: 'food', price: 4.99, description: 'Heart-healthy oats rich in beta-glucans.', category: 'Grains', inStock: true },
      { id: 'food-chia', name: 'Premium Organic Chia Seeds (250g)', type: 'food', price: 6.50, description: 'Rich source of fiber and omega-3.', category: 'Superfoods', inStock: true },
      { id: 'food-oil', name: 'Extra Virgin Cold-Pressed Olive Oil (500ml)', type: 'food', price: 11.99, description: 'Monounsaturated fats perfect for cardiovascular health.', category: 'Oils', inStock: true },
      { id: 'food-ginger', name: 'Fresh Organic Ginger Root (200g)', type: 'food', price: 2.50, description: 'Natural anti-inflammatory root.', category: 'Herbs', inStock: true }
    ]
  },
  {
    id: 'pharm-2',
    name: 'Wellness Hub Pharmacy & Organics',
    address: '112 Wellness Way (1.5 miles away)',
    phone: '+1 (555) 765-4321',
    distance: '1.5 miles',
    rating: 4.7,
    catalog: [
      { id: 'med-amlo', name: 'Amlodipine (5mg - 30 tablets)', type: 'medicine', price: 8.99, description: 'Calcium channel blocker for blood pressure.', category: 'Hypertension', inStock: true },
      { id: 'med-jard', name: 'Jardiance (10mg - 30 tablets)', type: 'medicine', price: 120.00, description: 'SGLT2 inhibitor for blood sugar & kidney protection.', category: 'Diabetes', inStock: true },
      { id: 'med-zolo', name: 'Sertraline (50mg - 30 tablets)', type: 'medicine', price: 14.50, description: 'SSRI antidepressant for mood regulation.', category: 'Mental Health', inStock: true },
      { id: 'med-lipit', name: 'Atorvastatin (20mg - 30 tablets)', type: 'medicine', price: 18.00, description: 'Statin to lower bad LDL cholesterol.', category: 'Cholesterol', inStock: true },
      { id: 'food-almonds', name: 'Raw Organic Almonds (500g)', type: 'food', price: 8.99, description: 'Excellent brain and cardiovascular nut.', category: 'Nuts', inStock: true },
      { id: 'food-honey', name: 'Raw Unpasteurized Wildflower Honey (350g)', type: 'food', price: 7.99, description: 'Natural antibiotic and throat soother.', category: 'Sweeteners', inStock: true },
      { id: 'food-turm', name: 'Pure Organic Turmeric Powder (100g)', type: 'food', price: 3.50, description: 'Anti-inflammatory curcumin spice.', category: 'Spices', inStock: true },
      { id: 'food-beet', name: 'Organic Beetroot Powder (200g)', type: 'food', price: 9.99, description: 'Vascular dilator for optimal pressure.', category: 'Superfoods', inStock: true }
    ]
  }
];
