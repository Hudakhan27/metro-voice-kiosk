import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  CheckCircle2,
  XCircle,
  QrCode,
  Banknote,
  Ticket,
  AlertTriangle,
  UserCheck,
  RotateCcw,
  Building2,
  TrainFront,
  Landmark,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  Briefcase,
  Sparkles,
} from 'lucide-react';

const STATIONS = [
  {
    id: 'kashmere-gate',
    name: 'Kashmere Gate',
    hindi: 'कश्मीरी गेट',
    line: 'Yellow Line',
    lineColor: 'bg-yellow-400 text-black',
    farePerTicket: 30,
    landmark: 'ISBT Bus Stand',
    iconType: 'bus',
    aliases: [
      'kashmere gate',
      'kashmiri gate',
      'kasmiri gate',
      'kashmere',
      'isbt',
      'kashmiri',
      'कश्मीरी गेट',
      'कश्मीरी',
      'कश्मीरे गेट',
      'आईएसबीटी',
    ],
  },
  {
    id: 'rajiv-chowk',
    name: 'Rajiv Chowk',
    hindi: 'राजीव चौक',
    line: 'Yellow & Blue Line',
    lineColor: 'bg-yellow-400 text-black',
    farePerTicket: 40,
    landmark: 'Connaught Place',
    iconType: 'landmark',
    aliases: [
      'rajiv chowk',
      'rajeev chowk',
      'rajeev chauk',
      'rajiv chauk',
      'cp',
      'connaught place',
      'राजीव चौक',
      'राजीव चोक',
      'कनॉट प्लेस',
    ],
  },
  {
    id: 'aiims',
    name: 'AIIMS',
    hindi: 'एम्स',
    line: 'Yellow Line',
    lineColor: 'bg-yellow-400 text-black',
    farePerTicket: 40,
    landmark: 'AIIMS Hospital',
    iconType: 'hospital',
    aliases: [
      'aiims',
      'ems',
      'aims',
      'hospital',
      'एम्स',
      'अस्पताल',
    ],
  },
  {
    id: 'new-delhi',
    name: 'New Delhi',
    hindi: 'नई दिल्ली',
    line: 'Yellow Line',
    lineColor: 'bg-yellow-400 text-black',
    farePerTicket: 35,
    landmark: 'Railway Station',
    iconType: 'train',
    aliases: [
      'new delhi',
      'railway station',
      'ndls',
      'delhi station',
      'nai dilli',
      'नई दिल्ली',
      'रेलवे स्टेशन',
    ],
  },
  {
    id: 'noida-sec-18',
    name: 'Noida Sector 18',
    hindi: 'नोएडा सेक्टर 18',
    line: 'Blue Line',
    lineColor: 'bg-blue-500 text-white',
    farePerTicket: 50,
    landmark: 'Atta Market',
    iconType: 'market',
    aliases: [
      'noida sector 18',
      'sector 18',
      'sec 18',
      'atta market',
      'noida 18',
      'नोएडा सेक्टर 18',
      'सेक्टर 18',
      'अट्टा मार्केट',
    ],
  },
  {
    id: 'noida-city-centre',
    name: 'Noida City Centre',
    hindi: 'नोएडा सिटी सेंटर',
    line: 'Blue Line',
    lineColor: 'bg-blue-500 text-white',
    farePerTicket: 50,
    landmark: 'City Centre Mall',
    iconType: 'mall',
    aliases: [
      'noida city centre',
      'noida city center',
      'city centre',
      'city center',
      'ncc',
      'नोएडा सिटी सेंटर',
      'सिटी सेंटर',
    ],
  },
  {
    id: 'botanical-garden',
    name: 'Botanical Garden',
    hindi: 'बोटैनिकल गार्डन',
    line: 'Blue & Magenta Line',
    lineColor: 'bg-blue-500 text-white',
    farePerTicket: 50,
    landmark: 'Garden Interchange',
    iconType: 'landmark',
    aliases: [
      'botanical garden',
      'botanical',
      'garden',
      'बोटैनिकल गार्डन',
      'गार्डन',
    ],
  },
  {
    id: 'hauz-khas',
    name: 'Hauz Khas',
    hindi: 'हौज़ खास',
    line: 'Yellow & Magenta Line',
    lineColor: 'bg-yellow-400 text-black',
    farePerTicket: 40,
    landmark: 'IIT / Deer Park',
    iconType: 'college',
    aliases: [
      'hauz khas',
      'haus khas',
      'hauz khaz',
      'iit',
      'हौज़ खास',
      'हौज खास',
    ],
  },
  {
    id: 'chandni-chowk',
    name: 'Chandni Chowk',
    hindi: 'चांदनी चौक',
    line: 'Yellow Line',
    lineColor: 'bg-yellow-400 text-black',
    farePerTicket: 30,
    landmark: 'Old Delhi Market',
    iconType: 'market',
    aliases: [
      'chandni chowk',
      'chandni chauk',
      'purani dilli',
      'old delhi',
      'चांदनी चौक',
      'चांदनी चोक',
      'पुरानी दिल्ली',
    ],
  },
  {
    id: 'central-secretariat',
    name: 'Central Secretariat',
    hindi: 'केंद्रीय सचिवालय',
    line: 'Yellow & Violet Line',
    lineColor: 'bg-purple-600 text-white',
    farePerTicket: 40,
    landmark: 'Government Offices',
    iconType: 'office',
    aliases: [
      'central secretariat',
      'secretariat',
      'sachivalaya',
      'central',
      'केंद्रीय सचिवालय',
      'सचिवालय',
    ],
  },
  {
    id: 'kirti-nagar',
    name: 'Kirti Nagar',
    hindi: 'कीर्ति नगर',
    line: 'Blue & Green Line',
    lineColor: 'bg-green-600 text-white',
    farePerTicket: 35,
    landmark: 'Furniture Market',
    iconType: 'market',
    aliases: [
      'kirti nagar',
      'kirti',
      'furniture',
      'कीर्ति नगर',
    ],
  },
  {
    id: 'meerut-south',
    name: 'Meerut South',
    hindi: 'मेरठ साउथ',
    line: 'RRTS / Metro Corridor',
    lineColor: 'bg-orange-500 text-black',
    farePerTicket: 60,
    landmark: 'South Expressway Link',
    iconType: 'train',
    aliases: [
      'meerut south',
      'merut south',
      'meerut',
      'merut',
      'मेरठ साउथ',
      'मेरठ',
    ],
  },
];

const POPULAR_SIX = STATIONS.slice(0, 6);

const NUMBER_WORDS = {
  '1': 1, 'one': 1, 'ek': 1, 'aik': 1, 'ek ticket': 1, '1 ticket': 1,
  '2': 2, 'two': 2, 'to': 2, 'too': 2, 'do': 2, 'dho': 2, 'two tickets': 2, 'do tickets': 2,
  '3': 3, 'three': 3, 'tree': 3, 'teen': 3, 'tin': 3, 'three tickets': 3, 'teen tickets': 3,
  '4': 4, 'four': 4, 'for': 4, 'char': 4, 'chaar': 4,
  '5': 5, 'five': 5, 'paanch': 5, 'panch': 5,
};

const HINDI_NUMBER_WORDS = [
  { word: 'एक', val: 1 },
  { word: '१', val: 1 },
  { word: 'दो', val: 2 },
  { word: '२', val: 2 },
  { word: 'तीन', val: 3 },
  { word: '३', val: 3 },
  { word: 'चार', val: 4 },
  { word: '४', val: 4 },
  { word: 'पांच', val: 5 },
  { word: 'पाँच', val: 5 },
  { word: '५', val: 5 },
];

function StationIcon({ type, className = 'w-10 h-10' }) {
  switch (type) {
    case 'bus':
      return <Building2 className={className} />;
    case 'train':
      return <TrainFront className={className} />;
    case 'hospital':
      return <HeartPulse className={className} />;
    case 'market':
    case 'mall':
      return <ShoppingBag className={className} />;
    case 'college':
      return <GraduationCap className={className} />;
    case 'office':
      return <Briefcase className={className} />;
    default:
      return <Landmark className={className} />;
  }
}

function extractCount(text) {
  const clean = text.toLowerCase().trim();
  const digitMatch = clean.match(/\b([1-9])\b/);
  if (digitMatch) return parseInt(digitMatch[1], 10);

  for (const [word, val] of Object.entries(NUMBER_WORDS)) {
    const regex = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (regex.test(clean)) return val;
  }

  for (const item of HINDI_NUMBER_WORDS) {
    if (clean.includes(item.word)) return item.val;
  }

  return null;
}

function matchStationInput(rawText) {
  const clean = rawText.toLowerCase().trim();
  if (!clean) return { type: 'none' };

  const hasNoida = clean.includes('noida') || clean.includes('नोएडा');
  const hasSpecificNoida =
    clean.includes('18') ||
    clean.includes('१८') ||
    clean.includes('city') ||
    clean.includes('सिटी');

  if (hasNoida && !hasSpecificNoida) {
    const options = STATIONS.filter(
      (s) => s.id === 'noida-sec-18' || s.id === 'noida-city-centre'
    );
    return { type: 'ambiguous', options };
  }

  for (const station of STATIONS) {
    for (const alias of station.aliases) {
      if (clean.includes(alias.toLowerCase())) {
        return { type: 'exact', station };
      }
    }
  }

  return { type: 'none' };
}

export default function App() {
  const [step, setStep] = useState('idle');
  const [selectedStation, setSelectedStation] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [ambiguousOptions, setAmbiguousOptions] = useState([]);
  const [failureCount, setFailureCount] = useState(0);
  const [showIconFallback, setShowIconFallback] = useState(false);
  const [staffCalled, setStaffCalled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [spokenPrompt, setSpokenPrompt] = useState(
    'Namaste! Mic dabayein ya bolein: Mujhe [station] jaana hai.'
  );
  const [lastHeard, setLastHeard] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(null);

  const recognitionRef = useRef(null);

  const speak = (text) => {
    setSpokenPrompt(text);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.92;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (step === 'dispensed') {
      const timer = setTimeout(() => {
        resetKiosk(false);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const resetKiosk = (shouldSpeak = true) => {
    setStep('idle');
    setSelectedStation(null);
    setTicketCount(1);
    setAmbiguousOptions([]);
    setFailureCount(0);
    setShowIconFallback(false);
    setStaffCalled(false);
    setPaymentMethod(null);
    setLastHeard('');
    if (shouldSpeak) {
      speak('Namaste! Mic dabayein ya bolein: Mujhe [station] jaana hai.');
    }
  };

  const handleVoiceFailure = (customReason = null) => {
    const nextFail = failureCount + 1;
    setFailureCount(nextFail);

    if (nextFail >= 2) {
      setShowIconFallback(true);
      setStep('destination');
      speak(
        'Baar-baar awaaz samajh nahi aayi. Neeche diye gaye bade button dabayein ya Staff Help chunein.'
      );
    } else {
      const msg =
        customReason ||
        'Shor ki wajah se sun nahi paaya. Mic ke paas aakar phir bolein.';
      speak(msg);
    }
  };

  const processUserUtterance = (rawInput, options = {}) => {
    const { forceNoise = false } = options;
    const text = (rawInput || '').trim();
    setLastHeard(text);

    if (forceNoise || !text) {
      handleVoiceFailure('Shor ki wajah se sun nahi paaya. Mic ke paas aakar phir bolein.');
      return;
    }

    const lower = text.toLowerCase();

    if (step === 'confirm') {
      if (
        /\b(haan|han|yes|ya|sahi|ok|okay|theek|thik)\b/i.test(lower) ||
        lower.includes('हां') ||
        lower.includes('हाँ')
      ) {
        setFailureCount(0);
        setShowIconFallback(false);
        setStep('payment');
        speak('Cash daalein ya QR scan karein.');
        return;
      }
      if (
        /\b(nahi|naa|na|no|galat|cancel)\b/i.test(lower) ||
        lower.includes('नहीं') ||
        lower.includes('ना')
      ) {
        setFailureCount(0);
        setStep('destination');
        speak('Theek hai, naya station bolein.');
        return;
      }
    }

    if (step === 'ambiguous' && ambiguousOptions.length > 0) {
      if (
        /\b(1|one|ek|pehla|first)\b/i.test(lower) ||
        lower.includes('एक') ||
        lower.includes('१')
      ) {
        const chosen = ambiguousOptions[0];
        setAmbiguousOptions([]);
        setSelectedStation(chosen);
        setFailureCount(0);
        setShowIconFallback(false);
        setStep('count');
        speak(`${chosen.name}, ${chosen.line}. Kitni tickets chahiye?`);
        return;
      }
      if (
        (/\b(2|two|do|doosra|second)\b/i.test(lower) ||
          lower.includes('दो') ||
          lower.includes('२')) &&
        ambiguousOptions[1]
      ) {
        const chosen = ambiguousOptions[1];
        setAmbiguousOptions([]);
        setSelectedStation(chosen);
        setFailureCount(0);
        setShowIconFallback(false);
        setStep('count');
        speak(`${chosen.name}, ${chosen.line}. Kitni tickets chahiye?`);
        return;
      }
    }

    if (step === 'count' && selectedStation) {
      const count = extractCount(lower);
      if (count && count >= 1 && count <= 10) {
        const totalFare = count * selectedStation.farePerTicket;
        setTicketCount(count);
        setFailureCount(0);
        setShowIconFallback(false);
        setStep('confirm');
        speak(`${count} tickets, ${totalFare} rupaye. Sahi hai? Haan ya Nahi bolein.`);
        return;
      }
    }

    const stationResult = matchStationInput(lower);
    const extractedNum = extractCount(lower);

    if (stationResult.type === 'exact') {
      const st = stationResult.station;
      setSelectedStation(st);
      setFailureCount(0);
      setShowIconFallback(false);

      if (extractedNum && extractedNum >= 1 && extractedNum <= 10) {
        const totalFare = extractedNum * st.farePerTicket;
        setTicketCount(extractedNum);
        setStep('confirm');
        speak(`${extractedNum} tickets, ${totalFare} rupaye. Sahi hai? Haan ya Nahi bolein.`);
      } else {
        setStep('count');
        speak(`${st.name}, ${st.line}. Kitni tickets chahiye?`);
      }
      return;
    }

    if (stationResult.type === 'ambiguous') {
      setAmbiguousOptions(stationResult.options);
      setFailureCount(0);
      setStep('ambiguous');
      speak('Noida Sector 18 ya Noida City Centre? Ek ya Do bolein.');
      return;
    }

    handleVoiceFailure();
  };

  const toggleMicrophone = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      speak(
        'Browser mic support nahi hai. Neeche test bar se awaaz simulate karein.'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'hi-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognitionRef.current = recognition;

      setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        processUserUtterance(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
        processUserUtterance('', { forceNoise: true });
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
      processUserUtterance('', { forceNoise: true });
    }
  };

  const handleSelectStationCard = (station) => {
    setSelectedStation(station);
    setFailureCount(0);
    setShowIconFallback(false);
    setStep('count');
    speak(`${station.name}, ${station.line}. Kitni tickets chahiye?`);
  };

  const handleSelectCountCard = (num) => {
    if (!selectedStation) return;
    const totalFare = num * selectedStation.farePerTicket;
    setTicketCount(num);
    setStep('confirm');
    speak(`${num} tickets, ${totalFare} rupaye. Sahi hai? Haan ya Nahi bolein.`);
  };

  const handleConfirmYes = () => {
    setStep('payment');
    speak('Cash daalein ya QR scan karein.');
  };

  const handleConfirmNo = () => {
    setStep('destination');
    speak('Theek hai, naya station bolein.');
  };

  const handleCompletePayment = (method) => {
    setPaymentMethod(method);
    setStep('dispensed');
    speak('Payment safal. Neeche se ticket lein. Shubh yatra!');
  };

  const totalFare = selectedStation ? selectedStation.farePerTicket * ticketCount : 0;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between select-none">
      {/* Top Header Bar */}
      <header className="border-b-4 border-yellow-400 bg-zinc-950 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-yellow-400 text-black p-3 rounded-2xl">
            <TrainFront className="w-9 h-9" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-yellow-400">
              METRO VOICE TICKET KIOSK
            </h1>
            <p className="text-lg text-zinc-300 font-semibold">
              Hindi • English • Hinglish | Senior &amp; Easy Voice Mode
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => speak(spokenPrompt)}
            className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 border-2 border-yellow-400 text-yellow-300 px-5 py-3 rounded-2xl text-xl font-bold"
          >
            <Volume2 className="w-7 h-7" />
            <span>Sunayein</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setStaffCalled(true);
              speak('Station sahayak ko bula liya gaya hai. Kripya yahin rahein.');
            }}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-3 rounded-2xl text-xl font-bold"
          >
            <UserCheck className="w-7 h-7" />
            <span>Staff Help</span>
          </button>

          <button
            type="button"
            onClick={() => resetKiosk(true)}
            className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border-2 border-zinc-600 text-white px-4 py-3 rounded-2xl text-xl font-bold"
          >
            <RotateCcw className="w-6 h-6" />
            <span>Reset</span>
          </button>
        </div>
      </header>

      {/* Staff Alert Banner */}
      {staffCalled && (
        <div className="bg-red-700 text-white px-6 py-4 text-center text-2xl font-black flex items-center justify-center gap-3">
          <AlertTriangle className="w-8 h-8 text-yellow-300 shrink-0" />
          <span>STATION STAFF ALERTED — Sahayak aapki madad ke liye aa rahe hain.</span>
        </div>
      )}

      {/* Main Kiosk Screen */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-8 max-w-5xl w-full mx-auto">
        {/* Spoken Prompt Banner */}
        <div className="w-full bg-zinc-900 border-4 border-yellow-400 rounded-3xl p-6 mb-8 text-center">
          <div className="inline-flex items-center gap-2 text-yellow-400 text-lg font-bold uppercase tracking-wider mb-2">
            <Volume2 className="w-6 h-6" />
            <span>Kiosk Voice Prompt</span>
          </div>
          <p className="text-3xl md:text-4xl font-extrabold text-white leading-snug">
            “{spokenPrompt}”
          </p>
          {lastHeard && (
            <p className="mt-3 text-xl text-yellow-300 font-semibold">
              Suna gaya: “{lastHeard}”
            </p>
          )}
        </div>

        {/* STEP 1 & STEP 2: IDLE / DESTINATION */}
        {(step === 'idle' || step === 'destination') && (
          <div className="w-full flex flex-col items-center gap-8">
            {!showIconFallback ? (
              <>
                <button
                  type="button"
                  onClick={toggleMicrophone}
                  className={`w-44 h-44 rounded-full flex flex-col items-center justify-center border-8 transition-transform active:scale-95 ${
                    isListening
                      ? 'bg-red-600 border-yellow-300 animate-pulse'
                      : 'bg-yellow-400 border-white text-black hover:bg-yellow-300'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-20 h-20 text-white" />
                  ) : (
                    <Mic className="w-20 h-20 text-black" />
                  )}
                  <span
                    className={`mt-2 text-xl font-black ${
                      isListening ? 'text-white' : 'text-black'
                    }`}
                  >
                    {isListening ? 'SUN RAHA HOON' : 'BOLEIN'}
                  </span>
                </button>

                <p className="text-2xl md:text-3xl text-zinc-200 font-bold text-center">
                  Udaharan: <span className="text-yellow-400">“Mujhe Rajeev Chauk jaana hai”</span>
                </p>
              </>
            ) : (
              /* 2-Failure Fallback: 6 Big Icon Station Cards */
              <div className="w-full">
                <div className="bg-amber-950 border-2 border-yellow-400 rounded-2xl p-4 mb-6 text-center">
                  <p className="text-2xl font-black text-yellow-300">
                    Bade Icon Button Dabaakar Station Chunein:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {POPULAR_SIX.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleSelectStationCard(st)}
                      className="bg-zinc-900 hover:bg-zinc-800 border-4 border-yellow-400 rounded-3xl p-6 flex flex-col items-center text-center gap-3 transition active:scale-95"
                    >
                      <div className="p-4 rounded-2xl bg-yellow-400 text-black">
                        <StationIcon type={st.iconType} className="w-12 h-12" />
                      </div>
                      <span className="text-3xl font-black text-white">{st.name}</span>
                      <span className="text-2xl font-bold text-yellow-300">{st.hindi}</span>
                      <span
                        className={`px-4 py-1 rounded-full text-lg font-black ${st.lineColor}`}
                      >
                        {st.line}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* AMBIGUOUS STATION CHOICE (MAX 2 LARGE CARDS) */}
        {step === 'ambiguous' && (
          <div className="w-full flex flex-col items-center gap-6">
            <h2 className="text-3xl font-black text-yellow-400 text-center">
              Kaunsa Station? (1 ya 2 bolein ya dabayein)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              {ambiguousOptions.slice(0, 2).map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSelectedStation(opt);
                    setAmbiguousOptions([]);
                    setStep('count');
                    speak(`${opt.name}, ${opt.line}. Kitni tickets chahiye?`);
                  }}
                  className="bg-zinc-900 hover:bg-zinc-800 border-4 border-yellow-400 rounded-3xl p-8 flex flex-col items-center gap-3 text-center"
                >
                  <span className="bg-yellow-400 text-black text-3xl font-black w-14 h-14 rounded-full flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-3xl md:text-4xl font-black text-white">
                    {opt.name}
                  </span>
                  <span className="text-2xl font-bold text-yellow-300">{opt.hindi}</span>
                  <span className={`px-4 py-1 rounded-full text-xl font-bold ${opt.lineColor}`}>
                    {opt.line}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3A: TICKET COUNT SELECTION */}
        {step === 'count' && selectedStation && (
          <div className="w-full flex flex-col items-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <span className="text-3xl md:text-4xl font-black text-white">
                {selectedStation.name}
              </span>
              <span
                className={`px-5 py-2 rounded-full text-2xl font-black ${selectedStation.lineColor}`}
              >
                {selectedStation.line}
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 w-full max-w-3xl">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleSelectCountCard(num)}
                  className="bg-zinc-900 hover:bg-yellow-400 hover:text-black border-4 border-yellow-400 rounded-3xl py-6 flex flex-col items-center justify-center transition"
                >
                  <span className="text-5xl font-black">{num}</span>
                  <span className="text-xl font-bold mt-1">
                    {num === 1 ? 'Ticket' : 'Tickets'}
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleMicrophone}
              className="mt-2 flex items-center gap-3 bg-yellow-400 text-black px-8 py-4 rounded-2xl text-2xl font-black"
            >
              <Mic className="w-8 h-8" />
              <span>{isListening ? 'Sun raha hoon...' : 'Awaaz se Number Bolein'}</span>
            </button>
          </div>
        )}

        {/* STEP 3B: CONFIRMATION (ONLY STATION, COUNT, FARE, GREEN YES / RED NO) */}
        {step === 'confirm' && selectedStation && (
          <div className="w-full flex flex-col items-center gap-8">
            <div className="w-full bg-zinc-900 border-4 border-white rounded-3xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-xl text-zinc-400 font-bold">STATION</p>
                <p className="text-3xl md:text-4xl font-black text-yellow-400 mt-1">
                  {selectedStation.name}
                </p>
                <span
                  className={`inline-block mt-2 px-4 py-1 rounded-full text-lg font-black ${selectedStation.lineColor}`}
                >
                  {selectedStation.line}
                </span>
              </div>

              <div>
                <p className="text-xl text-zinc-400 font-bold">TICKETS</p>
                <p className="text-5xl font-black text-white mt-1">{ticketCount}</p>
              </div>

              <div>
                <p className="text-xl text-zinc-400 font-bold">KUL KIRAYA (FARE)</p>
                <p className="text-5xl font-black text-emerald-400 mt-1">₹{totalFare}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              <button
                type="button"
                onClick={handleConfirmYes}
                className="bg-green-600 hover:bg-green-500 border-4 border-white text-white rounded-3xl py-7 px-6 flex items-center justify-center gap-4 text-3xl md:text-4xl font-black shadow-lg active:scale-95"
              >
                <CheckCircle2 className="w-12 h-12 shrink-0" />
                <span>HAAN / हाँ / YES</span>
              </button>

              <button
                type="button"
                onClick={handleConfirmNo}
                className="bg-red-600 hover:bg-red-500 border-4 border-white text-white rounded-3xl py-7 px-6 flex items-center justify-center gap-4 text-3xl md:text-4xl font-black shadow-lg active:scale-95"
              >
                <XCircle className="w-12 h-12 shrink-0" />
                <span>NAHI / नहीं / NO</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: PAYMENT (QR CODE + CASH SLOT) */}
        {step === 'payment' && selectedStation && (
          <div className="w-full flex flex-col items-center gap-6">
            <p className="text-3xl font-black text-yellow-400">
              Bhugtan Karein: ₹{totalFare} ({ticketCount} Ticket{ticketCount > 1 ? 's' : ''})
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <button
                type="button"
                onClick={() => handleCompletePayment('UPI QR')}
                className="bg-zinc-900 hover:bg-zinc-800 border-4 border-yellow-400 rounded-3xl p-8 flex flex-col items-center gap-4 text-center"
              >
                <div className="bg-white text-black p-5 rounded-2xl">
                  <QrCode className="w-24 h-24" />
                </div>
                <span className="text-3xl font-black text-yellow-400">UPI QR SCAN KAREIN</span>
                <span className="text-xl text-zinc-300">
                  (Prototype: Yahan click karke payment poora karein)
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleCompletePayment('CASH')}
                className="bg-zinc-900 hover:bg-zinc-800 border-4 border-emerald-400 rounded-3xl p-8 flex flex-col items-center gap-4 text-center"
              >
                <div className="bg-emerald-500 text-black p-5 rounded-2xl">
                  <Banknote className="w-24 h-24" />
                </div>
                <span className="text-3xl font-black text-emerald-400">CASH DAALEIN</span>
                <span className="text-xl text-zinc-300">
                  (Notes / Coins slot — click to simulate cash)
                </span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: TICKET DISPENSED */}
        {step === 'dispensed' && selectedStation && (
          <div className="w-full bg-zinc-900 border-4 border-emerald-400 rounded-3xl p-8 flex flex-col items-center text-center gap-5">
            <div className="bg-emerald-500 text-black p-5 rounded-full animate-bounce">
              <Ticket className="w-16 h-16" />
            </div>
            <h2 className="text-4xl font-black text-emerald-400">
              PAYMENT SAFAL! TICKET LE LEIN
            </h2>
            <p className="text-3xl font-bold text-white">
              {selectedStation.name} • {ticketCount} Ticket{ticketCount > 1 ? 's' : ''} • ₹
              {totalFare} ({paymentMethod})
            </p>
            <p className="text-2xl text-yellow-300 font-semibold">
              Shubh Yatra! 6 second mein screen apne aap shuru ho jayegi.
            </p>
          </div>
        )}
      </main>

      {/* Bottom Edge-Case & Speech Simulator Bar */}
      <footer className="bg-zinc-950 border-t-2 border-zinc-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-yellow-400">
            <Sparkles className="w-4 h-4" />
            <span>TEST SIMULATOR:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => processUserUtterance('Mujhe Rajeev Chauk ki 2 tickets chahiye')}
              className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold px-3 py-1.5 rounded-lg border border-zinc-700"
            >
              1. Happy Path (“Rajeev Chauk 2”)
            </button>

            <button
              type="button"
              onClick={() => processUserUtterance('Noida')}
              className="bg-zinc-800 hover:bg-zinc-700 text-yellow-300 text-sm font-semibold px-3 py-1.5 rounded-lg border border-zinc-700"
            >
              2. Ambiguous (“Noida”)
            </button>

            <button
              type="button"
              onClick={() => processUserUtterance('Kasmiri Gate')}
              className="bg-zinc-800 hover:bg-zinc-700 text-cyan-300 text-sm font-semibold px-3 py-1.5 rounded-lg border border-zinc-700"
            >
              3. Accent (“Kasmiri Gate”)
            </button>

            <button
              type="button"
              onClick={() => processUserUtterance('', { forceNoise: true })}
              className="bg-red-950 hover:bg-red-900 text-red-200 text-sm font-semibold px-3 py-1.5 rounded-lg border border-red-700"
            >
              4. Station Noise (2x = Icons)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
