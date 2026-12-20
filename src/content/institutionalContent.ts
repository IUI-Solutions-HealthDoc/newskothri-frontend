import type { InstitutionalKind } from "../views/InstitutionalPage";

export type InstitutionalBlock = { h?: string; p: string };
export type InstitutionalValue = { hi: string; en: string };
export type InstitutionalQuote = { h?: string; text: string; by?: string };
export type InstitutionalTeamMember = {
  name: string;
  role: string;
  bio: string[];
};

export type InstitutionalPageContent = {
  kicker: string;
  title: string;
  lead: string;
  blocks: InstitutionalBlock[];
  values: InstitutionalValue[];
  quote: InstitutionalQuote | null;
  teamHeading?: string;
  team?: InstitutionalTeamMember[];
  asideNote: string;
};

const EMPTY: InstitutionalPageContent = {
  kicker: "",
  title: "",
  lead: "",
  blocks: [],
  values: [],
  quote: null,
  asideNote: "",
};

const ABOUT_EN: InstitutionalPageContent = {
  kicker: "About News Kothri",
  title: "Who We Are",
  lead: "News Kothri is an independent digital news and media platform committed to bringing stories that matter to the forefront.",
  blocks: [
    {
      p: "In an age where information travels faster than ever, we believe journalism must go beyond breaking news, sensational headlines and fleeting trends. It must question, investigate, explain and hold power accountable.",
    },
    {
      p: "At News Kothri, we bring together credible reporting, insightful analysis, ground-level perspectives and compelling storytelling to help audiences understand not just what is happening, but also why it matters.",
    },
    {
      p: "From politics and governance to society, culture, education, economy and international affairs, we cover the issues shaping our world with curiosity, clarity and conviction.",
    },
    {
      p: "We believe every story has a deeper meaning, every headline has a larger context, and every citizen deserves access to information that empowers them to think independently.",
    },
  ],
  values: [],
  quote: {
    text: "We don't just report the news. We explore the story behind it.",
  },
  teamHeading: "Editorial Leadership",
  team: [
    {
      name: "Bal Krishan Sharma",
      role: "Editor-in-Chief, News Kothri",
      bio: [
        "An alumnus of the Indian Institute of Mass Communication (IIMC), New Delhi, one of India's most prestigious institutions for journalism and mass communication, Bal Krishan Sharma is a journalist and media professional serving as the Editor-in-Chief of News Kothri.",
        "With a keen interest in political affairs, public policy and social issues, he leads the editorial vision of News Kothri, focusing on credible reporting, incisive analysis and compelling storytelling.",
        "His journalistic philosophy is rooted in factual accuracy, independent thinking and the belief that journalism should inform, question and empower.",
        "He believes journalism should not tell people what to think, but give them the facts and perspective to think for themselves.",
      ],
    },
    {
      name: "Nilesh Mehra",
      role: "Editor, News Kothri",
      bio: [
        "A journalism graduate from the Indian Institute of Mass Communication (IIMC), New Delhi, Nilesh Mehra brings an editorial perspective shaped by his academic grounding in media and journalism.",
        "As Editor of News Kothri, he plays an important role in shaping stories, refining narratives and maintaining the editorial standards of the platform. His focus lies in responsible journalism, sharp news presentation and storytelling that connects facts with their larger context.",
        "He believes that good journalism is as much about asking the right questions as it is about finding the right answers.",
      ],
    },
  ],
  asideNote: "",
};

const ABOUT_HI: InstitutionalPageContent = {
  kicker: "न्यूज़ कोठ्री के बारे में",
  title: "हम कौन हैं",
  lead: "न्यूज़ कोठ्री एक स्वतंत्र डिजिटल न्यूज़ और मीडिया प्लेटफ़ॉर्म है, जो समाज के लिए मायने रखने वाली ख़बरों को सामने लाने के लिए प्रतिबद्ध है।",
  blocks: [
    {
      p: "ऐसे दौर में जब सूचनाएँ पहले से कहीं अधिक तेज़ी से फैलती हैं, हमारा मानना है कि पत्रकारिता को ब्रेकिंग न्यूज़, सनसनीखेज़ सुर्ख़ियों और क्षणिक ट्रेंड्स से आगे बढ़ना चाहिए। पत्रकारिता का दायित्व सवाल पूछना, जाँच करना, संदर्भ समझाना और सत्ता से जवाबदेही तय करना है।",
    },
    {
      p: "न्यूज़ कोठ्री में हम विश्वसनीय रिपोर्टिंग, गहन विश्लेषण, ज़मीनी दृष्टिकोण और प्रभावशाली स्टोरीटेलिंग को एक साथ लाते हैं, ताकि पाठक और दर्शक न केवल यह जान सकें कि क्या हो रहा है, बल्कि यह भी समझ सकें कि वह क्यों महत्वपूर्ण है।",
    },
    {
      p: "राजनीति और शासन से लेकर समाज, संस्कृति, शिक्षा, अर्थव्यवस्था और अंतरराष्ट्रीय मामलों तक — हम दुनिया को आकार देने वाले मुद्दों को जिज्ञासा, स्पष्टता और दृढ़ विश्वास के साथ कवर करते हैं।",
    },
    {
      p: "हमारा विश्वास है कि हर ख़बर का एक गहरा अर्थ होता है, हर सुर्ख़ी के पीछे एक बड़ा संदर्भ होता है, और हर नागरिक को ऐसी जानकारी पाने का अधिकार है जो उसे स्वतंत्र रूप से सोचने की शक्ति दे।",
    },
  ],
  values: [],
  quote: {
    text: "हम केवल ख़बरें रिपोर्ट नहीं करते — हम ख़बर के पीछे की कहानी को सामने लाते हैं।",
  },
  teamHeading: "संपादकीय नेतृत्व",
  team: [
    {
      name: "बाल कृष्ण शर्मा",
      role: "प्रधान संपादक, न्यूज़ कोठ्री",
      bio: [
        "भारत के पत्रकारिता एवं जनसंचार के सबसे प्रतिष्ठित संस्थानों में से एक, भारतीय जनसंचार संस्थान (IIMC), नई दिल्ली के पूर्व छात्र बाल कृष्ण शर्मा एक पत्रकार और मीडिया प्रोफ़ेशनल हैं, जो न्यूज़ कोठ्री के प्रधान संपादक के रूप में कार्यरत हैं।",
        "राजनीतिक मामलों, लोक नीति और सामाजिक मुद्दों में गहरी रुचि के साथ वे न्यूज़ कोठ्री के संपादकीय दृष्टिकोण का नेतृत्व करते हैं, जिसका केंद्र विश्वसनीय रिपोर्टिंग, तीक्ष्ण विश्लेषण और प्रभावशाली स्टोरीटेलिंग है।",
        "उनका पत्रकारिता दर्शन तथ्यात्मक सटीकता, स्वतंत्र चिंतन और इस विश्वास पर आधारित है कि पत्रकारिता का उद्देश्य लोगों को सूचित करना, सवाल उठाना और सशक्त बनाना होना चाहिए।",
        "उनका मानना है कि पत्रकारिता को लोगों को यह नहीं बताना चाहिए कि क्या सोचना है, बल्कि उन्हें वे तथ्य और दृष्टिकोण देने चाहिए जिनसे वे स्वयं सोच सकें।",
      ],
    },
    {
      name: "नीलेश मेहरा",
      role: "संपादक, न्यूज़ कोठ्री",
      bio: [
        "भारतीय जनसंचार संस्थान (IIMC), नई दिल्ली से पत्रकारिता में स्नातक नीलेश मेहरा मीडिया और पत्रकारिता की अपनी सुदृढ़ शैक्षणिक पृष्ठभूमि से समृद्ध संपादकीय दृष्टिकोण लेकर आते हैं।",
        "न्यूज़ कोठ्री के संपादक के रूप में वे कहानियों को आकार देने, नैरेटिव को निखारने और प्लेटफ़ॉर्म के संपादकीय मानकों को बनाए रखने में महत्वपूर्ण भूमिका निभाते हैं। उनका ध्यान ज़िम्मेदार पत्रकारिता, सटीक समाचार प्रस्तुति और ऐसी स्टोरीटेलिंग पर है जो तथ्यों को उनके व्यापक संदर्भ से जोड़ती है।",
        "उनका मानना है कि अच्छी पत्रकारिता जितनी सही उत्तर खोजने के बारे में है, उतनी ही सही सवाल पूछने के बारे में भी है।",
      ],
    },
  ],
  asideNote: "",
};

const VISION_EN: InstitutionalPageContent = {
  kicker: "News Kothri",
  title: "Our Vision",
  lead: "To build a credible, independent and influential digital media organisation that makes journalism more meaningful, accessible and impactful.",
  blocks: [
    {
      p: "We envision a media landscape where facts take precedence over narratives, questions are encouraged over blind acceptance, and journalism serves as a bridge between information and understanding.",
    },
    {
      p: "Our ambition is to create an informed society that doesn't merely consume news but understands it, questions it and engages with it.",
    },
    {
      p: "We aspire to become a trusted voice in Indian journalism, reaching audiences across platforms and languages while staying rooted in the fundamental values of truth, accountability and public interest.",
    },
  ],
  values: [],
  quote: null,
  asideNote: "",
};

const VISION_HI: InstitutionalPageContent = {
  kicker: "न्यूज़ कोठ्री",
  title: "हमारा विज़न",
  lead: "एक विश्वसनीय, स्वतंत्र और प्रभावशाली डिजिटल मीडिया संस्थान का निर्माण करना, जो पत्रकारिता को अधिक सार्थक, सुलभ और प्रभावी बनाए।",
  blocks: [
    {
      p: "हम एक ऐसे मीडिया परिदृश्य की कल्पना करते हैं जहाँ नैरेटिव से ऊपर तथ्यों को प्राथमिकता दी जाए, अंध-स्वीकृति के बजाय सवाल पूछने को प्रोत्साहित किया जाए, और पत्रकारिता सूचना व समझ के बीच एक सेतु का कार्य करे।",
    },
    {
      p: "हमारा लक्ष्य एक ऐसे जागरूक समाज का निर्माण करना है जो केवल समाचारों का उपभोग न करे, बल्कि उन्हें समझे, उन पर सवाल उठाए और उनसे सक्रिय रूप से जुड़े।",
    },
    {
      p: "हम सत्य, जवाबदेही और जनहित के मूलभूत मूल्यों से जुड़े रहते हुए विभिन्न प्लेटफ़ॉर्मों और भाषाओं में दर्शकों व पाठकों तक पहुँचकर भारतीय पत्रकारिता की एक विश्वसनीय आवाज़ बनने की आकांक्षा रखते हैं।",
    },
  ],
  values: [],
  quote: null,
  asideNote: "",
};

export function getInstitutionalContent(
  kind: InstitutionalKind,
  lang: "hi" | "en"
): InstitutionalPageContent {
  if (kind === "about") return lang === "hi" ? ABOUT_HI : ABOUT_EN;
  if (kind === "vision") return lang === "hi" ? VISION_HI : VISION_EN;

  if (kind === "mission") {
    return {
      ...EMPTY,
      kicker: lang === "hi" ? "संस्था" : "Institution",
      title: lang === "hi" ? "मिशन" : "Mission",
    };
  }

  return EMPTY;
}
