-- ============================================================
--  AYUSHMAN PHYSIOFIT — Migration 0007: Seed data
-- ============================================================
-- Idempotent: uses ON CONFLICT DO NOTHING.
-- Replace [PLACEHOLDER] values with real clinic data before launch.
-- ============================================================

-- ─── Clinic settings ──────────────────────────────────────────────────────
INSERT INTO public.clinic_settings (id, clinic_name, tagline_en, tagline_te, phone, whatsapp, email,
  address_en, address_te, city, state, pin, working_hours, slot_duration_minutes)
VALUES (
  1,
  'Ayushman Physiofit Rehab Center',
  'Healing You Back to Life',
  'మీ జీవితాన్ని మళ్ళీ చురుకుగా మార్చడం',
  '+91 [PHONE]',
  '+91 [WHATSAPP]',
  'info@ayushmanphysiofit.com',
  '[Door No.], [Street], [Area], [City], Andhra Pradesh — [PIN]',
  '[తలుపు నం.], [వీధి], [ప్రాంతం], [నగరం], ఆంధ్రప్రదేశ్ — [పిన్]',
  '[City]',
  'Andhra Pradesh',
  '[PIN]',
  '{"mon":{"open":"09:00","close":"19:00"},"tue":{"open":"09:00","close":"19:00"},"wed":{"open":"09:00","close":"19:00"},"thu":{"open":"09:00","close":"19:00"},"fri":{"open":"09:00","close":"19:00"},"sat":{"open":"09:00","close":"14:00"},"sun":null}',
  45
)
ON CONFLICT (id) DO NOTHING;

-- ─── Services ─────────────────────────────────────────────────────────────
INSERT INTO public.services (id, category, slug, name_en, name_te, description_en, description_te,
  conditions_en, conditions_te, what_to_expect_en, what_to_expect_te, typical_sessions, order_index)
VALUES
(
  'a1b2c3d4-0001-0001-0001-000000000001',
  'orthopedic',
  'orthopedic-sports',
  'Orthopedic & Sports Physiotherapy',
  'ఆర్థోపెడిక్ & స్పోర్ట్స్ ఫిజియోథెరపీ',
  'Comprehensive treatment for musculoskeletal conditions — from chronic back pain to post-surgical rehabilitation and sports injuries. Our therapists use evidence-based techniques to restore your strength, flexibility, and confidence.',
  'మస్కులోస్కెలెటల్ పరిస్థితులకు సమగ్ర చికిత్స — దీర్ఘకాలిక వీపు నొప్పి నుండి శస్త్రచికిత్స అనంతర పునరావాసం మరియు క్రీడా గాయాల వరకు.',
  ARRAY['Back & neck pain', 'Knee & hip pain', 'Sports injuries', 'Post-surgical rehab', 'Shoulder impingement', 'Disc herniation', 'Frozen shoulder', 'Arthritis'],
  ARRAY['వీపు & మెడ నొప్పి', 'మోకాలు & తుంటి నొప్పి', 'క్రీడా గాయాలు', 'శస్త్రచికిత్స అనంతర పునరావాసం'],
  'Your first session includes a thorough assessment of your posture, movement, and pain levels. We''ll design a personalised treatment plan combining manual therapy, targeted exercises, and education to help you recover fully.',
  'మీ మొదటి సెషన్‌లో మీ భంగిమ, కదలిక మరియు నొప్పి స్థాయిల సమగ్ర అంచనా ఉంటుంది.',
  12,
  1
),
(
  'a1b2c3d4-0002-0002-0002-000000000002',
  'neuro',
  'neuro-rehabilitation',
  'Neuro Rehabilitation',
  'న్యూరో రిహాబిలిటేషన్',
  'Specialised rehabilitation for neurological conditions. We work with stroke survivors, Parkinson''s patients, and those recovering from spinal cord injuries to regain independence and quality of life.',
  'న్యూరోలాజికల్ పరిస్థితులకు ప్రత్యేక పునరావాసం. స్ట్రోక్ వచ్చినవారు, పార్కిన్సన్స్ రోగులు మరియు వెన్నెముక గాయాల నుండి కోలుకుంటున్నవారితో మేము స్వాతంత్ర్యం మరియు జీవన నాణ్యతను మళ్ళీ పొందడానికి పని చేస్తాం.',
  ARRAY['Stroke recovery', 'Parkinson''s disease', 'Spinal cord injury', 'Multiple sclerosis', 'Brain injury', 'Balance disorders', 'Peripheral neuropathy'],
  ARRAY['స్ట్రోక్ రికవరీ', 'పార్కిన్సన్స్ వ్యాధి', 'వెన్నెముక గాయం', 'బ్రెయిన్ ఇంజురీ'],
  'Neuro rehab is a gradual, goal-oriented process. Each session builds on the last, challenging your nervous system to form new pathways. We involve your family in the process and celebrate every milestone with you.',
  'న్యూరో రిహాబ్ ఒక క్రమంగా, లక్ష్య-ఆధారిత ప్రక్రియ. ప్రతి సెషన్ మునుపటిదానిపై నిర్మిస్తుంది.',
  24,
  2
),
(
  'a1b2c3d4-0003-0003-0003-000000000003',
  'pediatric',
  'pediatric-therapy',
  'Pediatric Therapy',
  'పిల్లల చికిత్స',
  'Gentle, play-based physiotherapy designed specifically for infants, toddlers, and children. We address developmental delays, coordination challenges, cerebral palsy, and more in a warm, child-friendly environment.',
  'శిశువులు, చిన్న పిల్లలు మరియు పిల్లల కోసం ప్రత్యేకంగా రూపొందించిన సున్నితమైన, ఆట-ఆధారిత ఫిజియోథెరపీ.',
  ARRAY['Developmental delays', 'Cerebral palsy', 'Coordination difficulties', 'Flat feet', 'Torticollis', 'Hypermobility', 'Gross motor delays', 'Post-fracture rehab'],
  ARRAY['అభివృద్ధి ఆలస్యాలు', 'సెరెబ్రల్ పాల్సీ', 'సమన్వయ ఇబ్బందులు', 'చదునైన పాదాలు'],
  'We make therapy fun! Sessions are structured as play activities that naturally encourage the movement and strength your child needs. We also teach parents how to continue exercises at home.',
  'మేము చికిత్సను సరదాగా మారుస్తాం! సెషన్లు ఆట కార్యకలాపాలుగా నిర్మించబడ్డాయి.',
  16,
  3
),
(
  'a1b2c3d4-0004-0004-0004-000000000004',
  'geriatric',
  'geriatric-care',
  'Geriatric Care & Fall Prevention',
  'వృద్ధుల సంరక్షణ & పతన నివారణ',
  'Keeping our elders active, independent, and safe. We focus on balance training, strength building, fall prevention, and management of age-related conditions like osteoporosis and osteoarthritis.',
  'మన పెద్దలను చురుకుగా, స్వతంత్రంగా మరియు సురక్షితంగా ఉంచడం. మేము సమతుల్య శిక్షణ, బలవర్థక నిర్మాణం మరియు పతన నివారణపై దృష్టి సారిస్తాం.',
  ARRAY['Fall prevention', 'Osteoporosis management', 'Osteoarthritis', 'Post-hip replacement', 'Balance disorders', 'Weakness & fatigue', 'Gait problems'],
  ARRAY['పతన నివారణ', 'ఆస్టియోపొరోసిస్ నిర్వహణ', 'ఆస్టియోఆర్థరైటిస్', 'సమతుల్యత రుగ్మతలు'],
  'Sessions are paced gently for comfort. We emphasise functional exercises — the movements your loved one needs for daily life. Home safety assessments are available as part of the programme.',
  'సెషన్లు సౌకర్యం కోసం సున్నితంగా పేస్ చేయబడతాయి. మేము క్రియాత్మక వ్యాయామాలను నొక్కి చెప్తాం.',
  20,
  4
),
(
  'a1b2c3d4-0005-0005-0005-000000000005',
  'home_visit',
  'home-visits',
  'Home Visits',
  'ఇంటి సందర్శనలు',
  'Professional physiotherapy delivered at your doorstep. Ideal for patients who are bedridden, post-surgery, or simply prefer the comfort and convenience of home-based care.',
  'మీ ఇంటి వద్ద నేరుగా అందించే నిపుణ ఫిజియోథెరపీ. పడకలో ఉన్న రోగులు, శస్త్రచికిత్స అనంతరం ఉన్నవారు లేదా ఇంటి-ఆధారిత సంరక్షణ సౌకర్యాన్ని ఇష్టపడేవారికి అనువైనది.',
  ARRAY['Post-surgery recovery', 'Bedridden patients', 'Elderly care', 'Stroke recovery at home', 'Post-fracture', 'Neurodegenerative conditions'],
  ARRAY['శస్త్రచికిత్స అనంతర కోలుకోవడం', 'పడకలో ఉన్న రోగులు', 'వృద్ధుల సంరక్షణ'],
  'A fully qualified therapist visits your home with all necessary equipment. Sessions are identical in quality to our clinic. Available within [Service Area] — confirm coverage when booking.',
  'పూర్తిగా అర్హులైన థెరపిస్ట్ అవసరమైన పరికరాలతో మీ ఇంటికి వస్తారు.',
  NULL,
  5
),
(
  'a1b2c3d4-0006-0006-0006-000000000006',
  'online',
  'online-consultations',
  'Online / Video Consultations',
  'ఆన్‌లైన్ / వీడియో సంప్రదింపులు',
  'Expert physiotherapy guidance from the comfort of your screen. Online sessions are ideal for initial assessments, follow-up reviews, home exercise instruction, and patients outside our service area.',
  'మీ స్క్రీన్ సౌకర్యం నుండి నిపుణ ఫిజియోథెరపీ మార్గదర్శకత్వం. ఆన్‌లైన్ సెషన్లు ప్రారంభ అంచనాలకు, ఫాలో-అప్ సమీక్షలకు అనువైనవి.',
  ARRAY['Initial consultations', 'Exercise programme review', 'Second opinions', 'Follow-up sessions', 'Patients outside service area', 'Busy schedules'],
  ARRAY['ప్రారంభ సంప్రదింపులు', 'వ్యాయామ కార్యక్రమ సమీక్ష', 'రెండవ అభిప్రాయాలు'],
  'Video calls via Google Meet, Zoom, or WhatsApp — your choice. You''ll receive a detailed exercise plan with video demonstrations after each session.',
  'Google Meet, Zoom లేదా WhatsApp ద్వారా వీడియో కాల్స్ — మీ ఎంపిక.',
  NULL,
  6
)
ON CONFLICT (id) DO NOTHING;

-- ─── Team members ──────────────────────────────────────────────────────────
INSERT INTO public.team_members (id, name_en, name_te, role_en, role_te, qualifications,
  specialties, languages, bio_en, bio_te, order_index)
VALUES
(
  'b1c2d3e4-0001-0001-0001-000000000001',
  'Dr. [Lead Therapist Name]',
  'డా. [ప్రధాన థెరపిస్ట్ పేరు]',
  'Chief Physiotherapist & Founder',
  'ముఖ్య ఫిజియోథెరపిస్ట్ & వ్యవస్థాపకుడు',
  'BPT, MPT (Ortho), [Certifications]',
  ARRAY['Orthopedic rehabilitation', 'Sports injuries', 'Manual therapy'],
  ARRAY['English', 'Telugu', 'Hindi'],
  '[Name] founded Ayushman Physiofit with a simple belief: that every patient deserves personalised, compassionate care. With over [X] years of experience, [Name] specialises in complex orthopedic cases and sports rehabilitation. [He/She] holds a Masters in Physiotherapy (Orthopedics) and is certified in [Certifications].',
  '[పేరు] ప్రతి రోగుడూ వ్యక్తిగతీకరించిన, కరుణతో కూడిన సంరక్షణకు అర్హులని నమ్మి ఆయుష్మాన్ ఫిజియోఫిట్‌ను స్థాపించారు.',
  1
),
(
  'b1c2d3e4-0002-0002-0002-000000000002',
  '[Senior Therapist Name]',
  '[సీనియర్ థెరపిస్ట్ పేరు]',
  'Senior Physiotherapist',
  'సీనియర్ ఫిజియోథెరపిస్ట్',
  'BPT, Diploma in Neuro Rehabilitation',
  ARRAY['Neuro rehabilitation', 'Stroke recovery', 'Balance training'],
  ARRAY['English', 'Telugu'],
  '[Name] brings [X] years of experience in neurological rehabilitation. [He/She] has helped hundreds of stroke survivors and Parkinson''s patients reclaim their independence through patient, goal-focused therapy.',
  '[పేరు] న్యూరోలాజికల్ రిహాబిలిటేషన్‌లో [X] సంవత్సరాల అనుభవాన్ని తీసుకొస్తారు.',
  2
),
(
  'b1c2d3e4-0003-0003-0003-000000000003',
  '[Pediatric Therapist Name]',
  '[పీడియాట్రిక్ థెరపిస్ట్ పేరు]',
  'Pediatric Physiotherapist',
  'పీడియాట్రిక్ ఫిజియోథెరపిస్ట్',
  'BPT, Certified Pediatric Physiotherapist',
  ARRAY['Pediatric therapy', 'Developmental delays', 'Cerebral palsy'],
  ARRAY['English', 'Telugu'],
  '[Name] has a special gift for working with children. With training in pediatric physiotherapy and a playful approach, [He/She] helps children with developmental delays and neurological conditions reach their full potential.',
  '[పేరు] పిల్లలతో పని చేయడంలో ప్రత్యేక నైపుణ్యం ఉంది.',
  3
),
(
  'b1c2d3e4-0004-0004-0004-000000000004',
  '[Geriatric Specialist Name]',
  '[జెరియాట్రిక్ స్పెషలిస్ట్ పేరు]',
  'Geriatric Physiotherapy Specialist',
  'జెరియాట్రిక్ ఫిజియోథెరపీ స్పెషలిస్ట్',
  'BPT, MSc Geriatric Rehabilitation',
  ARRAY['Geriatric care', 'Fall prevention', 'Osteoporosis management'],
  ARRAY['English', 'Telugu'],
  '[Name] is passionate about healthy ageing. [He/She] works closely with elderly patients and their families to maintain independence, prevent falls, and manage the challenges of ageing with grace and dignity.',
  '[పేరు] ఆరోగ్యకరమైన వృద్ధాప్యం పట్ల మక్కువగా ఉంటారు.',
  4
)
ON CONFLICT (id) DO NOTHING;

-- ─── FAQs ─────────────────────────────────────────────────────────────────
INSERT INTO public.faqs (id, question_en, question_te, answer_en, answer_te, topic, order_index)
VALUES
(
  'c1d2e3f4-0001-0001-0001-000000000001',
  'Do I need a doctor''s referral to see a physiotherapist?',
  'ఫిజియోథెరపిస్ట్‌ను చూడటానికి నాకు డాక్టర్ రెఫరల్ అవసరమా?',
  'No, you do not need a referral. You can book an appointment directly with us. However, if you have recent scan reports or a doctor''s notes, please bring them along — they help us understand your condition better.',
  'లేదు, మీకు రెఫరల్ అవసరం లేదు. మీరు నేరుగా మాతో అపాయింట్‌మెంట్ బుక్ చేసుకోవచ్చు.',
  'general', 1
),
(
  'c1d2e3f4-0002-0002-0002-000000000002',
  'How many sessions will I need?',
  'నాకు ఎన్ని సెషన్లు అవసరం?',
  'The number of sessions depends on your condition, its severity, and how your body responds to treatment. After your first assessment, your therapist will give you a realistic estimate. Most acute conditions improve significantly in 6–10 sessions; chronic or neurological conditions may need more.',
  'సెషన్ల సంఖ్య మీ పరిస్థితి, దాని తీవ్రత మరియు మీ శరీరం చికిత్సకు ఎలా స్పందిస్తుందో దానిపై ఆధారపడుతుంది.',
  'general', 2
),
(
  'c1d2e3f4-0003-0003-0003-000000000003',
  'What should I wear to my appointment?',
  'నా అపాయింట్‌మెంట్‌కి నేను ఏమి వేసుకోవాలి?',
  'Wear loose, comfortable clothing that allows the therapist to access the area being treated. For lower-body conditions, shorts or trackpants are ideal. For upper-body or shoulder issues, a sleeveless top or shirt helps.',
  'థెరపిస్ట్ చికిత్స చేయబడే ప్రాంతాన్ని చేరుకోవడానికి అనుమతించే వదులైన, సౌకర్యవంతమైన బట్టలు ధరించండి.',
  'appointments', 3
),
(
  'c1d2e3f4-0004-0004-0004-000000000004',
  'Is physiotherapy painful?',
  'ఫిజియోథెరపీ నొప్పిగా ఉంటుందా?',
  'Physiotherapy should not be painful. Some techniques, like deep tissue massage or joint mobilisation, may cause mild discomfort during the session, but nothing severe. We always work within your comfort level and ask for feedback throughout.',
  'ఫిజియోథెరపీ నొప్పిగా ఉండకూడదు. కొన్ని పద్ధతులు సెషన్ సమయంలో తేలికపాటి అసౌకర్యాన్ని కలిగించవచ్చు, కానీ తీవ్రంగా ఏమీ లేదు.',
  'appointments', 4
),
(
  'c1d2e3f4-0005-0005-0005-000000000005',
  'Do you offer home visits?',
  'మీరు ఇంటి సందర్శనలు అందిస్తారా?',
  'Yes! We offer home visits for patients who are unable to travel or prefer the convenience of home-based care. Our therapist brings all necessary equipment. Home visits are available within [service area] — please confirm when booking.',
  'అవును! ప్రయాణించలేని లేదా ఇంటి-ఆధారిత సంరక్షణ సౌకర్యాన్ని ఇష్టపడే రోగులకు మేము ఇంటి సందర్శనలు అందిస్తాం.',
  'services', 5
),
(
  'c1d2e3f4-0006-0006-0006-000000000006',
  'Can you treat children?',
  'మీరు పిల్లలకు చికిత్స చేయగలరా?',
  'Absolutely. We have a dedicated pediatric physiotherapist who specialises in treating infants and children. We use gentle, play-based techniques to make the experience positive and effective.',
  'తప్పకుండా. మాకు శిశువులు మరియు పిల్లలకు చికిత్స చేయడంలో నిపుణులైన పీడియాట్రిక్ ఫిజియోథెరపిస్ట్ ఉన్నారు.',
  'services', 6
),
(
  'c1d2e3f4-0007-0007-0007-000000000007',
  'What payment methods do you accept?',
  'మీరు ఏ చెల్లింపు పద్ధతులు అంగీకరిస్తారు?',
  'We accept cash, UPI (PhonePe, Google Pay, Paytm), debit and credit cards, and net banking at the clinic. For advance online bookings, payment is processed securely via Razorpay.',
  'మేము నగదు, UPI (ఫోన్‌పే, గూగుల్ పే, పేటీఎం), డెబిట్ మరియు క్రెడిట్ కార్డులు మరియు నెట్ బ్యాంకింగ్ అంగీకరిస్తాం.',
  'booking', 7
),
(
  'c1d2e3f4-0008-0008-0008-000000000008',
  'What is your cancellation policy?',
  'మీ రద్దు విధానం ఏమిటి?',
  'We ask for at least 24 hours'' notice for cancellations so we can offer the slot to another patient. Cancellations made with less than 24 hours'' notice may incur a small fee. You can cancel or reschedule easily from your patient account or by calling us.',
  'మేము మరొక రోగికి స్లాట్ ఆఫర్ చేయగలిగేలా రద్దులకు కనీసం 24 గంటల నోటీసు అడుగుతాం.',
  'booking', 8
),
(
  'c1d2e3f4-0009-0009-0009-000000000009',
  'Do online consultations work?',
  'ఆన్‌లైన్ సంప్రదింపులు పని చేస్తాయా?',
  'Very well for many conditions! Online sessions are excellent for initial assessments, follow-ups, exercise guidance, and second opinions. While hands-on treatment isn''t possible online, your therapist can guide you through exercises, review your posture, and provide a full programme.',
  'చాలా పరిస్థితులకు చాలా బాగా పని చేస్తాయి! ఆన్‌లైన్ సెషన్లు ప్రారంభ అంచనాలు, ఫాలో-అప్‌లు మరియు వ్యాయామ మార్గదర్శకత్వానికి అద్భుతంగా ఉంటాయి.',
  'services', 9
),
(
  'c1d2e3f4-0010-0010-0010-000000000010',
  'How do I prepare for my first appointment?',
  'నా మొదటి అపాయింట్‌మెంట్ కోసం నేను ఎలా సిద్ధం కావాలి?',
  'Please arrive 10 minutes early to complete a short intake form. Bring any relevant scan reports, X-rays, or doctor''s letters. Wear comfortable clothing. Most importantly — feel free to ask questions! Your first session is as much about us understanding your needs as it is about treatment.',
  'ఒక చిన్న ఇన్‌టేక్ ఫారమ్ పూర్తి చేయడానికి 10 నిమిషాల ముందే రండి. సంబంధిత స్కాన్ నివేదికలు, ఎక్స్-రేలు తీసుకురండి.',
  'appointments', 10
)
ON CONFLICT (id) DO NOTHING;

-- ─── Exercise videos ───────────────────────────────────────────────────────
INSERT INTO public.exercise_videos (id, title_en, title_te, description_en, body_area,
  conditions, difficulty, duration_minutes, video_url, order_index)
VALUES
(
  'd1e2f3a4-0001-0001-0001-000000000001',
  'Gentle Neck Stretches for Stiffness & Pain',
  'దృఢత్వం & నొప్పి కోసం సున్నితమైన మెడ స్ట్రెచ్‌లు',
  'Five gentle neck stretches you can do at your desk to relieve tension and improve mobility. Suitable for beginners.',
  'neck',
  ARRAY['neck pain', 'stiffness', 'desk workers', 'cervical spondylosis'],
  'beginner',
  10,
  'https://www.youtube.com/embed/[VIDEO_ID_1]',
  1
),
(
  'd1e2f3a4-0002-0002-0002-000000000002',
  'Lower Back Pain Relief — 7 Daily Exercises',
  'వెన్నునొప్పి నివారణ — 7 రోజువారీ వ్యాయామాలు',
  'A gentle routine targeting lower back muscles to reduce pain and prevent recurrence. Perfect for home use.',
  'back',
  ARRAY['lower back pain', 'lumbar pain', 'disc problems', 'posture'],
  'beginner',
  15,
  'https://www.youtube.com/embed/[VIDEO_ID_2]',
  2
),
(
  'd1e2f3a4-0003-0003-0003-000000000003',
  'Shoulder Mobility Exercises After Injury',
  'గాయం తర్వాత భుజం చలనశీలత వ్యాయామాలు',
  'Progressive shoulder exercises to restore range of motion. Suitable after frozen shoulder treatment or sports injury.',
  'shoulder',
  ARRAY['shoulder pain', 'frozen shoulder', 'rotator cuff', 'shoulder impingement'],
  'intermediate',
  12,
  'https://www.youtube.com/embed/[VIDEO_ID_3]',
  3
),
(
  'd1e2f3a4-0004-0004-0004-000000000004',
  'Knee Strengthening for Arthritis & Post-Surgery',
  'ఆర్థరైటిస్ & శస్త్రచికిత్స అనంతరం మోకాలు బలపరిచే వ్యాయామాలు',
  'Low-impact exercises to strengthen the muscles around your knee, reduce pain, and improve stability.',
  'knee',
  ARRAY['knee arthritis', 'knee pain', 'post knee surgery', 'meniscus', 'ACL recovery'],
  'beginner',
  18,
  'https://www.youtube.com/embed/[VIDEO_ID_4]',
  4
),
(
  'd1e2f3a4-0005-0005-0005-000000000005',
  'Balance & Fall Prevention for Seniors',
  'వృద్ధులకు సమతుల్య & పతన నివారణ',
  'Simple standing exercises to improve balance and reduce the risk of falls. Can be done near a wall or chair for safety.',
  'general',
  ARRAY['balance', 'fall prevention', 'elderly', 'vertigo', 'Parkinson''s'],
  'beginner',
  12,
  'https://www.youtube.com/embed/[VIDEO_ID_5]',
  5
)
ON CONFLICT (id) DO NOTHING;

-- ─── Blog posts ────────────────────────────────────────────────────────────
INSERT INTO public.blog_posts (id, slug, title_en, title_te, excerpt_en, content_en,
  status, published_at, seo_title_en, seo_description_en)
VALUES
(
  'e1f2a3b4-0001-0001-0001-000000000001',
  '5-exercises-lower-back-pain',
  '5 Simple Exercises to Relieve Lower Back Pain at Home',
  'ఇంట్లో వెన్నునొప్పిని తగ్గించడానికి 5 సులభమైన వ్యాయామాలు',
  'Lower back pain is one of the most common reasons people visit a physiotherapist. These five gentle exercises can help reduce pain and prevent it from coming back.',
  '<p>Lower back pain affects millions of people worldwide, and it is one of the most common reasons patients visit us at Ayushman Physiofit. The good news is that most cases of lower back pain respond very well to physiotherapy — and there are exercises you can do at home to speed up your recovery.</p><p><strong>Important:</strong> These exercises are general guidance. If your pain is severe, radiates down your leg, or is accompanied by numbness, please consult your physiotherapist before starting.</p><h2>1. Knee-to-chest stretch</h2><p>Lie on your back with your knees bent. Gently pull one knee towards your chest, hold for 20 seconds, then switch. Repeat 3 times on each side.</p>',
  'published',
  now() - interval '7 days',
  '5 Exercises for Lower Back Pain | Ayushman Physiofit',
  'Simple home exercises for lower back pain relief, recommended by physiotherapists at Ayushman Physiofit Rehab Center.'
),
(
  'e1f2a3b4-0002-0002-0002-000000000002',
  'recovering-from-sports-injuries',
  'What to Expect When Recovering from a Sports Injury',
  'క్రీడా గాయం నుండి కోలుకున్నప్పుడు ఏమి ఆశించాలి',
  'Sports injuries can be frustrating, but with the right approach, most athletes make a full recovery. Here''s what a typical rehabilitation journey looks like.',
  '<p>Whether you''re a professional athlete or a weekend warrior, a sports injury can feel like your world has come to a halt. At Ayushman Physiofit, we work with athletes of all levels to get them back in the game safely and confidently.</p><h2>The phases of sports injury rehabilitation</h2><p><strong>Phase 1 — Pain control (Days 1–7):</strong> The priority is reducing pain and swelling. Rest, ice, compression, and elevation (RICE) are your best friends in this phase. Your physiotherapist may also use electrical stimulation or ultrasound therapy.</p>',
  'published',
  now() - interval '14 days',
  'Sports Injury Recovery Guide | Ayushman Physiofit',
  'Expert guide to recovering from sports injuries. Learn what to expect from physiotherapy rehabilitation at Ayushman Physiofit.'
)
ON CONFLICT (id) DO NOTHING;

-- ─── Gallery (placeholder entries — replace image_url with real uploads) ──
INSERT INTO public.gallery (id, caption_en, caption_te, alt_text, image_url, category, order_index)
VALUES
(
  'f1a2b3c4-0001-0001-0001-000000000001',
  'Our main treatment area',
  'మా ప్రధాన చికిత్స ప్రాంతం',
  'Bright, modern physiotherapy treatment room with therapy beds',
  '/placeholder/gallery-1.jpg',
  'clinic',
  1
),
(
  'f1a2b3c4-0002-0002-0002-000000000002',
  'Exercise & rehabilitation gym',
  'వ్యాయామ & పునరావాస జిమ్',
  'Rehabilitation gym with exercise equipment',
  '/placeholder/gallery-2.jpg',
  'clinic',
  2
),
(
  'f1a2b3c4-0003-0003-0003-000000000003',
  'Reception and waiting area',
  'రిసెప్షన్ మరియు వేచి ఉండే ప్రాంతం',
  'Warm and welcoming reception area with comfortable seating',
  '/placeholder/gallery-3.jpg',
  'clinic',
  3
),
(
  'f1a2b3c4-0004-0004-0004-000000000004',
  'Pediatric therapy room',
  'పీడియాట్రిక్ చికిత్స గది',
  'Child-friendly therapy room with colourful decor',
  '/placeholder/gallery-4.jpg',
  'clinic',
  4
)
ON CONFLICT (id) DO NOTHING;
