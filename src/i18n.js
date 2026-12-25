// Interface texts. Gym details, plans, coaches and classes are in site.config.json.
export const locales = { fr: 'fr', en: 'en', ar: 'ar-MA' }
/** "2026-12-29" as "mardi 29 décembre" in the visitor's language. */
export const longDate = (date, lang) => {
  const text = new Intl.DateTimeFormat(locales[lang], { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
  // French writes the first of the month as "1er".
  return lang === 'fr' ? text.replace(/ 1 /, ' 1er ') : text
}
export const strings = {
  fr: {
    language: 'Langue', darkMode: 'Mode sombre', skip: 'Aller au contenu',
    title: 'Trouvez la formule', titleThin: 'à votre poids.', howLong: 'Pour combien de temps ?',
    months: { m1: '1 mois', m3: '3 mois', m12: '12 mois' }, perMonth: 'DH par mois', total: '{p} DH en une fois', saved: 'Vous économisez {p} DH', noFee: 'Sans frais d’inscription.',
    trial: 'Réserver ma séance gratuite', free: 'Première séance gratuite.', womenShort: 'Femmes : de {a} à {b}, du lundi au samedi.', try: 'Essayer', trialClass: 'Cours à essayer (facultatif)', noChoice: 'Je ne sais pas encore', booked: 'Cours demandé : {c}.', reply: 'Nous vous appelons {d} pour confirmer.', quick: 'Confirmer plus vite sur WhatsApp', quickText: 'Bonjour {s}, je viens de demander un essai. Je m’appelle {n}.', trialLabel: 'Essai',
    timetable: 'Les cours de la semaine', womenOnly: 'Femmes uniquement', womenBanner: 'La salle est réservée aux femmes du lundi au samedi, de {a} à {b}.', women: 'Femmes', min: '{n} min', noClass: 'Pas de cours pour ce choix. Essayez un autre jour.',
    coaches: 'Vos coachs', sample: 'Noms, prix et horaires d’exemple.',
    join: 'Essai gratuit', joinLead: 'Laissez votre numéro, nous vous appelons pour fixer la séance.',
    name: 'Votre nom', phone: 'Votre téléphone', phoneHint: 'Par exemple 06 12 34 56 78', plan: 'Formule qui vous intéresse', womenPref: 'Je préfère les horaires femmes', message: 'Un mot sur votre objectif (facultatif)',
    nameError: 'Écrivez votre nom.', phoneError: 'Écrivez un numéro marocain à 10 chiffres.', send: 'Envoyer ma demande', sending: 'Envoi…',
    done: 'Demande reçue.', again: 'Envoyer une autre demande', tooMany: 'Vous avez déjà envoyé plusieurs demandes. Réessayez dans dix minutes.', failed: 'L’envoi n’a pas marché. Vérifiez la connexion et réessayez, ou écrivez-nous sur WhatsApp.',
    visit: 'Venir nous voir', week: 'Lundi au samedi', sunday: 'Dimanche', call: 'Appeler', whatsapp: 'WhatsApp', directions: 'Itinéraire', hello: 'Bonjour {s}, j’ai une question.', owner: 'Espace gérant',
    password: 'Mot de passe', signIn: 'Se connecter', wrong: 'Mot de passe incorrect.', signOut: 'Se déconnecter', back: 'Voir le site',
    requests: 'Demandes', overview: 'Vue d’ensemble', all: 'Toutes', status: { new: 'Nouvelle', contacted: 'Contactée', joined: 'Inscrite', declined: 'Sans suite' }, statusLabel: 'Suivi',
    empty: 'Aucune demande ici pour le moment.', loading: 'Chargement…', loadError: 'Impossible de charger les demandes.', retry: 'Réessayer', remove: 'Supprimer', confirmRemove: 'Supprimer la demande de {n} ? Cette action est définitive.', byPlan: 'Demandes par formule', lastDays: 'Demandes des 7 derniers jours',
  },
  en: {
    language: 'Language', darkMode: 'Dark mode', skip: 'Skip to content',
    title: 'Find the plan', titleThin: 'that fits your weight.', howLong: 'For how long?',
    months: { m1: '1 month', m3: '3 months', m12: '12 months' }, perMonth: 'DH a month', total: '{p} DH paid once', saved: 'You save {p} DH', noFee: 'No joining fee.',
    trial: 'Book my free session', free: 'Your first session is free.', womenShort: 'Women only: {a} to {b}, Monday to Saturday.', try: 'Try it', trialClass: 'Class to try (optional)', noChoice: 'I don’t know yet', booked: 'Class requested: {c}.', reply: 'We will call you {d} to confirm.', quick: 'Confirm faster on WhatsApp', quickText: 'Hello {s}, I just asked for a trial. My name is {n}.', trialLabel: 'Trial',
    timetable: 'This week’s classes', womenOnly: 'Women only', womenBanner: 'The gym is for women only, Monday to Saturday, from {a} to {b}.', women: 'Women', min: '{n} min', noClass: 'No class for this choice. Try another day.',
    coaches: 'Your coaches', sample: 'Sample names, prices and times.',
    join: 'Free trial', joinLead: 'Leave your number and we will call to set the session.',
    name: 'Your name', phone: 'Your phone', phoneHint: 'For example 06 12 34 56 78', plan: 'Plan you are interested in', womenPref: 'I prefer the women’s hours', message: 'A word about your goal (optional)',
    nameError: 'Write your name.', phoneError: 'Write a 10-digit Moroccan number.', send: 'Send my request', sending: 'Sending…',
    done: 'Request received.', again: 'Send another request', tooMany: 'You have already sent several requests. Try again in ten minutes.', failed: 'Sending did not work. Check your connection and try again, or message us on WhatsApp.',
    visit: 'Come and see us', week: 'Monday to Saturday', sunday: 'Sunday', call: 'Call', whatsapp: 'WhatsApp', directions: 'Directions', hello: 'Hello {s}, I have a question.', owner: 'Owner area',
    password: 'Password', signIn: 'Sign in', wrong: 'Wrong password.', signOut: 'Sign out', back: 'See the site',
    requests: 'Requests', overview: 'Overview', all: 'All', status: { new: 'New', contacted: 'Contacted', joined: 'Joined', declined: 'Closed' }, statusLabel: 'Follow-up',
    empty: 'No requests here yet.', loading: 'Loading…', loadError: 'The requests could not be loaded.', retry: 'Try again', remove: 'Delete', confirmRemove: 'Delete the request from {n}? This cannot be undone.', byPlan: 'Requests by plan', lastDays: 'Requests in the last 7 days',
  },
  ar: {
    language: 'اللغة', darkMode: 'الوضع الداكن', skip: 'انتقل إلى المحتوى',
    title: 'اختاروا الاشتراك', titleThin: 'الذي يناسبكم.', howLong: 'لأي مدة؟',
    months: { m1: 'شهر', m3: '3 أشهر', m12: '12 شهرا' }, perMonth: 'درهم في الشهر', total: '{p} درهم دفعة واحدة', saved: 'توفرون {p} درهم', noFee: 'دون رسوم التسجيل.',
    trial: 'أحجز حصتي المجانية', free: 'الحصة الأولى مجانية.', womenShort: 'أوقات النساء: من {a} إلى {b}، من الاثنين إلى السبت.', try: 'جرّب', trialClass: 'الحصة التي تودون تجربتها (اختياري)', noChoice: 'لم أقرر بعد', booked: 'الحصة المطلوبة: {c}.', reply: 'سنتصل بكم {d} للتأكيد.', quick: 'أكدوا بسرعة عبر واتساب', quickText: 'مرحبا {s}، طلبت حصة تجريبية. اسمي {n}.', trialLabel: 'الحصة التجريبية',
    timetable: 'حصص الأسبوع', womenOnly: 'للنساء فقط', womenBanner: 'القاعة خاصة بالنساء من الاثنين إلى السبت، من {a} إلى {b}.', women: 'نساء', min: '{n} دقيقة', noClass: 'لا توجد حصة لهذا الاختيار. جربوا يوما آخر.',
    coaches: 'مدربوكم', sample: 'أسماء وأثمنة وأوقات نموذجية.',
    join: 'حصة تجريبية مجانية', joinLead: 'اتركوا رقمكم وسنتصل بكم لتحديد الحصة.',
    name: 'اسمكم', phone: 'رقم هاتفكم', phoneHint: 'مثلا 06 12 34 56 78', plan: 'الاشتراك الذي يهمكم', womenPref: 'أفضل أوقات النساء', message: 'كلمة عن هدفكم (اختياري)',
    nameError: 'اكتبوا اسمكم.', phoneError: 'اكتبوا رقما مغربيا من 10 أرقام.', send: 'إرسال الطلب', sending: 'جار الإرسال…',
    done: 'توصلنا بطلبكم.', again: 'إرسال طلب آخر', tooMany: 'أرسلتم عدة طلبات. أعيدوا المحاولة بعد عشر دقائق.', failed: 'لم ينجح الإرسال. تأكدوا من الاتصال وأعيدوا المحاولة، أو راسلونا على واتساب.',
    visit: 'زورونا', week: 'من الاثنين إلى السبت', sunday: 'الأحد', call: 'اتصل', whatsapp: 'واتساب', directions: 'الاتجاهات', hello: 'مرحبا {s}، لدي سؤال.', owner: 'فضاء المسير',
    password: 'كلمة السر', signIn: 'دخول', wrong: 'كلمة السر غير صحيحة.', signOut: 'خروج', back: 'عرض الموقع',
    requests: 'الطلبات', overview: 'نظرة عامة', all: 'الكل', status: { new: 'جديد', contacted: 'تم الاتصال', joined: 'مسجل', declined: 'مغلق' }, statusLabel: 'المتابعة',
    empty: 'لا توجد طلبات هنا بعد.', loading: 'جار التحميل…', loadError: 'تعذر تحميل الطلبات.', retry: 'إعادة المحاولة', remove: 'حذف', confirmRemove: 'حذف طلب {n}؟ لا يمكن التراجع.', byPlan: 'الطلبات حسب الاشتراك', lastDays: 'طلبات آخر 7 أيام',
  },
}
