/* =========================================================
   Nurse Study · Banco de contenido incorporado
   Formato de preguntas de opción múltiple: { q, a: correcta, d: [distractores] }
   ========================================================= */
const NS_DATA = {
  topics: [
    'Signos Vitales',
    'Anatomía',
    'Equipo Médico',
    'Comunicación con el Paciente',
    'Medicamentos',
    'Emergencias'
  ],

  /* ---------- VOCABULARIO ---------- */
  vocab: [
    // Signos Vitales
    { topic: 'Signos Vitales', word: 'blood pressure', meaning: 'presión arterial', def: 'the force of blood against the walls of the arteries' },
    { topic: 'Signos Vitales', word: 'heart rate', meaning: 'frecuencia cardíaca', def: 'the number of heartbeats per minute' },
    { topic: 'Signos Vitales', word: 'pulse', meaning: 'pulso', def: 'the rhythmic beat felt in an artery, for example at the wrist' },
    { topic: 'Signos Vitales', word: 'temperature', meaning: 'temperatura', def: 'how hot or cold the body is' },
    { topic: 'Signos Vitales', word: 'respiratory rate', meaning: 'frecuencia respiratoria', def: 'the number of breaths a person takes per minute' },
    { topic: 'Signos Vitales', word: 'oxygen saturation', meaning: 'saturación de oxígeno', def: 'the percentage of oxygen in the blood' },
    { topic: 'Signos Vitales', word: 'fever', meaning: 'fiebre', def: 'a body temperature that is higher than normal' },
    { topic: 'Signos Vitales', word: 'thermometer', meaning: 'termómetro', def: 'an instrument used to measure body temperature' },
    // Anatomía
    { topic: 'Anatomía', word: 'heart', meaning: 'corazón', def: 'the organ that pumps blood through the body' },
    { topic: 'Anatomía', word: 'lungs', meaning: 'pulmones', def: 'the two organs in the chest used for breathing' },
    { topic: 'Anatomía', word: 'liver', meaning: 'hígado', def: 'a large organ that cleans the blood and helps digestion' },
    { topic: 'Anatomía', word: 'kidney', meaning: 'riñón', def: 'an organ that filters the blood and produces urine' },
    { topic: 'Anatomía', word: 'stomach', meaning: 'estómago', def: 'the organ where food is digested' },
    { topic: 'Anatomía', word: 'bone', meaning: 'hueso', def: 'one of the hard parts that form the skeleton' },
    { topic: 'Anatomía', word: 'skin', meaning: 'piel', def: 'the outer covering of the body' },
    { topic: 'Anatomía', word: 'vein', meaning: 'vena', def: 'a blood vessel that carries blood back to the heart' },
    { topic: 'Anatomía', word: 'brain', meaning: 'cerebro', def: 'the organ inside the head that controls thought and the body' },
    // Equipo Médico
    { topic: 'Equipo Médico', word: 'stethoscope', meaning: 'estetoscopio', def: 'an instrument used to listen to the heart and lungs' },
    { topic: 'Equipo Médico', word: 'syringe', meaning: 'jeringa', def: 'a device with a needle used to inject or remove fluids' },
    { topic: 'Equipo Médico', word: 'gloves', meaning: 'guantes', def: 'covers for the hands that protect against infection' },
    { topic: 'Equipo Médico', word: 'wheelchair', meaning: 'silla de ruedas', def: 'a chair with wheels for people who cannot walk' },
    { topic: 'Equipo Médico', word: 'stretcher', meaning: 'camilla', def: 'a flat bed used to carry a patient who is lying down' },
    { topic: 'Equipo Médico', word: 'bandage', meaning: 'venda', def: 'a strip of material used to cover or protect a wound' },
    { topic: 'Equipo Médico', word: 'IV drip', meaning: 'suero intravenoso', def: 'a system that puts fluids directly into a vein' },
    { topic: 'Equipo Médico', word: 'face mask', meaning: 'mascarilla', def: 'a covering for the nose and mouth' },
    // Comunicación con el Paciente
    { topic: 'Comunicación con el Paciente', word: 'pain', meaning: 'dolor', def: 'an unpleasant physical feeling caused by illness or injury' },
    { topic: 'Comunicación con el Paciente', word: 'dizzy', meaning: 'mareado', def: 'feeling that everything is spinning around you' },
    { topic: 'Comunicación con el Paciente', word: 'nausea', meaning: 'náuseas', def: 'the feeling that you are going to vomit' },
    { topic: 'Comunicación con el Paciente', word: 'allergy', meaning: 'alergia', def: 'a bad reaction of the body to a substance' },
    { topic: 'Comunicación con el Paciente', word: 'symptom', meaning: 'síntoma', def: 'a sign of illness that the patient notices' },
    { topic: 'Comunicación con el Paciente', word: 'appointment', meaning: 'cita', def: 'an arranged time to see a doctor or nurse' },
    { topic: 'Comunicación con el Paciente', word: 'discharge', meaning: 'alta médica', def: 'official permission for a patient to leave the hospital' },
    { topic: 'Comunicación con el Paciente', word: 'swelling', meaning: 'hinchazón', def: 'an increase in the size of a part of the body' },
    // Medicamentos
    { topic: 'Medicamentos', word: 'pill', meaning: 'pastilla', def: 'a small solid piece of medicine that you swallow' },
    { topic: 'Medicamentos', word: 'dose', meaning: 'dosis', def: 'the amount of medicine to take at one time' },
    { topic: 'Medicamentos', word: 'prescription', meaning: 'receta médica', def: "a doctor's written order for medicine" },
    { topic: 'Medicamentos', word: 'side effect', meaning: 'efecto secundario', def: 'an unwanted effect caused by a medicine' },
    { topic: 'Medicamentos', word: 'painkiller', meaning: 'analgésico', def: 'a medicine that reduces pain' },
    { topic: 'Medicamentos', word: 'antibiotic', meaning: 'antibiótico', def: 'a medicine that kills bacteria' },
    { topic: 'Medicamentos', word: 'ointment', meaning: 'pomada', def: 'a cream that you put on the skin' },
    { topic: 'Medicamentos', word: 'injection', meaning: 'inyección', def: 'medicine given into the body with a needle' },
    // Emergencias
    { topic: 'Emergencias', word: 'bleeding', meaning: 'sangrado', def: 'the loss of blood from the body' },
    { topic: 'Emergencias', word: 'wound', meaning: 'herida', def: 'an injury where the skin is cut or broken' },
    { topic: 'Emergencias', word: 'burn', meaning: 'quemadura', def: 'an injury caused by fire or heat' },
    { topic: 'Emergencias', word: 'fracture', meaning: 'fractura', def: 'a break in a bone' },
    { topic: 'Emergencias', word: 'CPR', meaning: 'RCP (reanimación cardiopulmonar)', def: 'an emergency technique of chest compressions and rescue breaths' },
    { topic: 'Emergencias', word: 'unconscious', meaning: 'inconsciente', def: 'not awake and not able to respond' },
    { topic: 'Emergencias', word: 'choking', meaning: 'atragantamiento', def: 'not able to breathe because something blocks the throat' },
    { topic: 'Emergencias', word: 'ambulance', meaning: 'ambulancia', def: 'a vehicle that takes sick or injured people to hospital' }
  ],

  /* ---------- PRONUNCIACIÓN (palabra + palabras parecidas) ---------- */
  pron: [
    { topic: 'Signos Vitales', word: 'pulse', similar: ['pulls', 'pause', 'purse'] },
    { topic: 'Signos Vitales', word: 'fever', similar: ['favor', 'fewer', 'feather'] },
    { topic: 'Signos Vitales', word: 'breath', similar: ['bread', 'breeze', 'brass'] },
    { topic: 'Anatomía', word: 'heart', similar: ['hurt', 'hard', 'art'] },
    { topic: 'Anatomía', word: 'lungs', similar: ['lunch', 'longs', 'lounge'] },
    { topic: 'Anatomía', word: 'liver', similar: ['lever', 'river', 'lover'] },
    { topic: 'Anatomía', word: 'chest', similar: ['chess', 'jest', 'cheat'] },
    { topic: 'Equipo Médico', word: 'gloves', similar: ['globes', 'loves', 'clothes'] },
    { topic: 'Equipo Médico', word: 'mask', similar: ['mass', 'task', 'musk'] },
    { topic: 'Equipo Médico', word: 'needle', similar: ['noodle', 'needed', 'nibble'] },
    { topic: 'Comunicación con el Paciente', word: 'pain', similar: ['pen', 'pine', 'paint'] },
    { topic: 'Comunicación con el Paciente', word: 'dizzy', similar: ['daisy', 'busy', 'dozy'] },
    { topic: 'Comunicación con el Paciente', word: 'cough', similar: ['cuff', 'calf', 'cove'] },
    { topic: 'Medicamentos', word: 'pill', similar: ['peel', 'bill', 'fill'] },
    { topic: 'Medicamentos', word: 'dose', similar: ['doze', 'those', 'toes'] },
    { topic: 'Medicamentos', word: 'shot', similar: ['shut', 'short', 'shoot'] },
    { topic: 'Emergencias', word: 'bleed', similar: ['blood', 'bled', 'blade'] },
    { topic: 'Emergencias', word: 'wound', similar: ['wand', 'wind', 'sound'] },
    { topic: 'Emergencias', word: 'burn', similar: ['born', 'barn', 'bun'] }
  ],

  /* ---------- READING ---------- */
  readings: [
    {
      topic: 'Signos Vitales', title: 'Taking Vital Signs',
      text: "Every morning, Nurse Ana checks the vital signs of her patients. First, she measures the temperature with a digital thermometer. Then she checks the pulse at the wrist for one full minute. Mr. López has a temperature of 38.5 °C, so Ana writes \"fever\" in his chart and informs the doctor. His blood pressure is 130/85 and his respiratory rate is 20 breaths per minute. Ana also uses a pulse oximeter to measure his oxygen saturation, which is 97%.",
      questions: [
        { q: 'What does Ana use to measure the temperature?', a: 'A digital thermometer', d: ['A stethoscope', 'A pulse oximeter', 'A blood pressure cuff'] },
        { q: 'How long does Ana check the pulse?', a: 'One full minute', d: ['Thirty seconds', 'Five minutes', 'Ten seconds'] },
        { q: 'Why does Ana inform the doctor?', a: 'Because Mr. López has a fever', d: ['Because his oxygen is very low', 'Because his blood pressure is very low', 'Because he cannot breathe'] }
      ]
    },
    {
      topic: 'Anatomía', title: 'The Human Heart',
      text: 'The heart is a muscle about the size of a fist. It is located in the chest, between the lungs. The heart has four chambers: two atria and two ventricles. Arteries carry blood away from the heart, and veins bring blood back to it. An adult heart beats about 60 to 100 times per minute at rest.',
      questions: [
        { q: 'Where is the heart located?', a: 'In the chest, between the lungs', d: ['Under the stomach', 'Next to the liver', 'In the lower abdomen'] },
        { q: 'How many chambers does the heart have?', a: 'Four', d: ['Two', 'Three', 'Six'] },
        { q: 'What do veins do?', a: 'Bring blood back to the heart', d: ['Carry blood away from the heart', 'Filter the blood', 'Produce oxygen'] }
      ]
    },
    {
      topic: 'Equipo Médico', title: 'Preparing the Room',
      text: 'Before a new patient arrives, Nurse Carlos prepares the room. He puts clean sheets on the bed and checks that the stretcher is ready in the hallway. He places a box of gloves, face masks and bandages on the table. He also tests the stethoscope and the blood pressure monitor. Finally, he puts a wheelchair next to the door, because the patient cannot walk.',
      questions: [
        { q: 'Why does Carlos put a wheelchair next to the door?', a: 'Because the patient cannot walk', d: ['Because it is broken', 'Because the doctor needs it', 'Because the room is small'] },
        { q: 'Where is the stretcher?', a: 'In the hallway', d: ['Next to the bed', 'In the bathroom', 'Under the table'] },
        { q: 'What does Carlos put on the table?', a: 'Gloves, face masks and bandages', d: ['Syringes and pills', 'Sheets and pillows', 'A thermometer and a scale'] }
      ]
    },
    {
      topic: 'Comunicación con el Paciente', title: 'A Conversation with a Patient',
      text: 'Nurse: Good morning, Mrs. Torres. How are you feeling today?\nPatient: Not very well. I feel dizzy and I have a headache.\nNurse: On a scale from one to ten, how bad is the pain?\nPatient: About a seven.\nNurse: Do you have any allergies to medication?\nPatient: Yes, I am allergic to penicillin.\nNurse: Thank you. I will tell the doctor right away.',
      questions: [
        { q: 'How does Mrs. Torres feel?', a: 'Dizzy, with a headache', d: ['Very well', 'Tired, with a cough', 'Hungry and cold'] },
        { q: 'How bad is her pain on a scale from 1 to 10?', a: 'Seven', d: ['Three', 'Ten', 'Five'] },
        { q: 'What is Mrs. Torres allergic to?', a: 'Penicillin', d: ['Aspirin', 'Latex', 'Seafood'] }
      ]
    },
    {
      topic: 'Medicamentos', title: 'Medication Time',
      text: 'At 8 a.m., Nurse Sofía gives Mr. Rivas his medication. The prescription says he must take one 500 mg antibiotic pill every eight hours, after meals. Before giving the dose, Sofía checks the patient\'s name and date of birth on his wristband. Mr. Rivas says the medicine makes him feel sick, so Sofía writes this possible side effect in the chart.',
      questions: [
        { q: 'How often must Mr. Rivas take the antibiotic?', a: 'Every eight hours', d: ['Every four hours', 'Once a day', 'Every twelve hours'] },
        { q: 'What does Sofía check before giving the dose?', a: 'The name and date of birth on the wristband', d: ['The blood pressure', 'The temperature', "The doctor's signature"] },
        { q: 'What does Sofía write in the chart?', a: 'A possible side effect', d: ['A new prescription', "The patient's address", 'The time of discharge'] }
      ]
    },
    {
      topic: 'Emergencias', title: 'Emergency Room Night',
      text: 'At 2 a.m., an ambulance arrives at the emergency room. A young man had a car accident. He has a deep wound on his leg and it is bleeding a lot. Nurse Diego applies pressure to the wound with a sterile bandage to stop the bleeding. The doctor thinks the man also has a fracture in his left arm, so they take him for an X-ray. The patient is conscious and can answer questions.',
      questions: [
        { q: 'Why is the man in the emergency room?', a: 'He had a car accident', d: ['He has a high fever', 'He fell from a ladder', 'He has a burn'] },
        { q: 'What does Diego do to stop the bleeding?', a: 'He applies pressure with a sterile bandage', d: ['He gives him a pill', 'He calls the police', 'He puts ice on his arm'] },
        { q: 'Why do they take the man for an X-ray?', a: 'The doctor thinks he has a fracture', d: ['He has a headache', 'He is unconscious', 'He has a burn on his hand'] }
      ]
    }
  ],

  /* ---------- LISTENING (el guion se reproduce con voz) ---------- */
  listening: [
    { topic: 'Signos Vitales', script: "The patient's blood pressure is one hundred twenty over eighty.", q: "What is the patient's blood pressure?", a: '120/80', d: ['110/80', '120/90', '128/80'] },
    { topic: 'Signos Vitales', script: 'Please sit down and relax. I am going to take your temperature. Put the thermometer under your tongue.', q: 'Where should the patient put the thermometer?', a: 'Under the tongue', d: ['Under the arm', 'In the ear', 'On the forehead'] },
    { topic: 'Signos Vitales', script: 'His heart rate is ninety-five beats per minute and his oxygen saturation is ninety-two percent.', q: 'What is the oxygen saturation?', a: '92%', d: ['95%', '82%', '99%'] },
    { topic: 'Anatomía', script: 'The patient has pain in the lower back, near the kidneys.', q: 'Where does the patient have pain?', a: 'In the lower back', d: ['In the chest', 'In the head', 'In the stomach'] },
    { topic: 'Anatomía', script: 'Take a deep breath, please. I am going to listen to your lungs.', q: 'What is the nurse going to listen to?', a: 'The lungs', d: ['The heart', 'The stomach', 'The throat'] },
    { topic: 'Equipo Médico', script: 'Nurse, please bring me a syringe and a pair of sterile gloves.', q: 'What does the doctor need?', a: 'A syringe and sterile gloves', d: ['A bandage and a mask', 'A stethoscope and gloves', 'A syringe and a thermometer'] },
    { topic: 'Equipo Médico', script: 'The patient cannot walk. Please bring a wheelchair to room twelve.', q: 'Which room needs a wheelchair?', a: 'Room 12', d: ['Room 20', 'Room 2', 'Room 11'] },
    { topic: 'Comunicación con el Paciente', script: 'Good afternoon. My name is Laura and I will be your nurse today. Do you have any pain right now?', q: "What is the nurse's name?", a: 'Laura', d: ['Lorena', 'Linda', 'Paula'] },
    { topic: 'Comunicación con el Paciente', script: 'Can you describe the pain? Is it sharp, dull or burning?', q: 'What is the nurse asking about?', a: 'The type of pain', d: ['The time of the appointment', "The patient's allergies", "The patient's address"] },
    { topic: 'Medicamentos', script: 'Take two tablets three times a day, after meals.', q: 'How many tablets should the patient take per day?', a: 'Six', d: ['Two', 'Three', 'Five'] },
    { topic: 'Medicamentos', script: 'This medicine may make you sleepy. Do not drive after you take it.', q: 'What is the side effect of the medicine?', a: 'It may make you sleepy', d: ['It may cause fever', 'It may cause pain', 'It may make you hungry'] },
    { topic: 'Emergencias', script: 'Call an ambulance! The patient is not breathing. Start CPR now.', q: 'What must they start?', a: 'CPR', d: ['An X-ray', 'An injection', 'An IV drip'] },
    { topic: 'Emergencias', script: 'The child has a burn on her right hand. Cool it with water for twenty minutes.', q: 'How long should they cool the burn?', a: 'Twenty minutes', d: ['Two minutes', 'Ten minutes', 'Thirty minutes'] }
  ],

  /* ---------- ARMAR ORACIONES ---------- */
  sentences: [
    { topic: 'Signos Vitales', text: "The nurse checks the patient's pulse every hour." },
    { topic: 'Signos Vitales', text: 'Her temperature is higher than normal today.' },
    { topic: 'Signos Vitales', text: 'I need to measure your blood pressure now.' },
    { topic: 'Anatomía', text: 'The heart pumps blood to the whole body.' },
    { topic: 'Anatomía', text: 'We use our lungs to breathe.' },
    { topic: 'Anatomía', text: 'The patient broke a bone in his arm.' },
    { topic: 'Equipo Médico', text: 'Always wear gloves when you touch a wound.' },
    { topic: 'Equipo Médico', text: 'Please bring the wheelchair to room five.' },
    { topic: 'Equipo Médico', text: 'The doctor listens to the heart with a stethoscope.' },
    { topic: 'Comunicación con el Paciente', text: 'How are you feeling this morning?' },
    { topic: 'Comunicación con el Paciente', text: 'Do you have any allergies to medication?' },
    { topic: 'Comunicación con el Paciente', text: 'Please tell me where it hurts.' },
    { topic: 'Medicamentos', text: 'Take this pill twice a day after meals.' },
    { topic: 'Medicamentos', text: 'The antibiotic may cause some side effects.' },
    { topic: 'Medicamentos', text: 'The doctor wrote a new prescription for you.' },
    { topic: 'Emergencias', text: 'Call an ambulance right now!' },
    { topic: 'Emergencias', text: 'Apply pressure to stop the bleeding.' },
    { topic: 'Emergencias', text: 'The patient has a fracture in his leg.' }
  ]
};
