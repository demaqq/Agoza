/**
 * Translations for the subscription plans (plan cards, checkout, FAQ).
 * English comes from `data/plansData.ts` and `PLANS_UI.en`; other languages
 * override field by field and fall back to English when something is missing.
 */
import type { Language, SubscriptionPlan } from '../types';
import { deepMerge, type DeepPartial } from './ui';

export interface PlansUi {
  modalTitle: string; modalSub: string;
  pageBadge: string; pageTitle: string; pageSub: string;
  currentLabel: string; currentActive: string;
  checkoutTitle: string; amountDue: string; perMonth: string; cancel: string;
  payLabel: string; instant: string; cbeApp: string; card: string; awashApp: string;
  accountLabel: string; accountPlaceholder: string;
  processing: string; activate: string; activated: string;
  recommended: string; fullFeatures: string; freeForever: string;
  unlimited: string; listings: string; photos: string; feeFree: string;
  labelListings: string; labelPhotos: string; labelFee: string; labelBoost: string;
  featuresIncluded: string; currentBtn: string;
  upgradePro: string; upgradeStarter: string; switchFree: string;
  matrixTitle: string; matrixSub: string; colFeature: string;
  rowListings: string; rowPhotos: string; rowBadge: string; rowFee: string; rowBoost: string; rowSupport: string;
  footerPay: string; close: string; demo: string;
  faqTitle: string; q1: string; a1: string; q2: string; a2: string; q3: string; a3: string;
  guaranteeTitle: string; guaranteeBody: string; postAd: string; back: string;
}

export interface PlanText {
  name: string; headline: string; badge: string; visibilityBoost: string; supportLevel: string; features: string[];
}

const ui_en: PlansUi = {
  modalTitle: 'Seller plans & pricing', modalSub: 'Simple monthly plans for sellers and merchants across Ethiopia.',
  pageBadge: 'Plans & pricing', pageTitle: 'Choose the plan that fits your business',
  pageSub: 'From occasional sellers to high-volume merchants, pick a monthly plan and switch whenever you like.',
  currentLabel: 'Your current plan:', currentActive: '{plan} plan',
  checkoutTitle: 'Upgrade to {name}', amountDue: 'Amount due:', perMonth: '/ month', cancel: 'Cancel',
  payLabel: 'Choose a payment method', instant: 'Instant', cbeApp: 'CBE app', card: 'Visa / Mastercard', awashApp: 'Awash app',
  accountLabel: 'Phone number or wallet account', accountPlaceholder: '+251 9… / 09…',
  processing: 'Processing payment via {method}…', activate: 'Activate {name} · {price}', activated: 'Plan activated: {name}',
  recommended: 'Recommended', fullFeatures: 'Full features', freeForever: 'free forever',
  unlimited: 'Unlimited', listings: '{count} listings', photos: '{count} photos', feeFree: '0% free',
  labelListings: 'Listings', labelPhotos: 'Photos', labelFee: 'Protection fee', labelBoost: 'Visibility',
  featuresIncluded: 'What\'s included:', currentBtn: 'Your current plan',
  upgradePro: 'Upgrade to Pro ({price}/mo)', upgradeStarter: 'Upgrade to Starter ({price}/mo)', switchFree: 'Switch to Free',
  matrixTitle: 'Compare plans', matrixSub: 'Free, Starter and Pro side by side.', colFeature: 'Feature',
  rowListings: 'Active listings', rowPhotos: 'Photos per item', rowBadge: 'Seller badge', rowFee: 'Protection fee', rowBoost: 'Visibility', rowSupport: 'Support',
  footerPay: 'Pay with Telebirr, CBE Birr, Chapa or Awash Bank. Switch or cancel any time.', close: 'Close',
  demo: 'Demo mode: plans activate instantly and no real payment is taken.',
  faqTitle: 'Frequently asked questions',
  q1: 'Can I upgrade or downgrade any time?', a1: 'Yes. You can switch between Free, Starter and Pro at any time. Changes apply immediately.',
  q2: 'How are my photos protected?', a2: 'Every photo you upload is stamped with the Agoza mark, so buyers can see the item clearly while your pictures stay yours.',
  q3: 'How do I pay with Telebirr or CBE Birr?', a3: 'Enter your phone number or wallet ID and confirm. Your plan is activated once the payment is confirmed.',
  guaranteeTitle: 'Buyer and seller protection', guaranteeBody: 'Agoza holds the buyer\'s payment until the item has been inspected in person, so both sides are covered.',
  postAd: '+ Post an ad now', back: 'Back to marketplace',
};

const ui_am: DeepPartial<PlansUi> = {
  modalTitle: 'የሻጭ ዕቅዶች እና ዋጋ', modalSub: 'ለመላው ኢትዮጵያ ሻጮችና ነጋዴዎች ቀላል ወርሃዊ ዕቅዶች።',
  pageBadge: 'ዕቅዶች እና ዋጋ', pageTitle: 'ለንግድዎ የሚስማማውን ዕቅድ ይምረጡ',
  pageSub: 'ከአልፎ አልፎ ሻጮች እስከ ትልልቅ ነጋዴዎች፣ ወርሃዊ ዕቅድ ይምረጡ፤ በፈለጉት ጊዜ ይቀይሩ።',
  currentLabel: 'አሁን ያለዎት ዕቅድ፦', currentActive: '{plan} ዕቅድ',
  checkoutTitle: 'ወደ {name} ያሻሽሉ', amountDue: 'የሚከፈል መጠን፦', perMonth: '/ በወር', cancel: 'ሰርዝ',
  payLabel: 'የክፍያ ዘዴ ይምረጡ', instant: 'ወዲያውኑ', cbeApp: 'የንግድ ባንክ መተግበሪያ', card: 'ቪዛ / ማስተርካርድ', awashApp: 'የአዋሽ መተግበሪያ',
  accountLabel: 'ስልክ ቁጥር ወይም የዋሌት መለያ', processing: 'በ{method} ክፍያ በሂደት ላይ…', activate: '{name} አስጀምር · {price}', activated: 'ዕቅድ ተጀምሯል፦ {name}',
  recommended: 'የሚመከር', fullFeatures: 'ሙሉ አገልግሎት', freeForever: 'ለዘላለም ነፃ',
  unlimited: 'ያልተገደበ', listings: '{count} ማስታወቂያዎች', photos: '{count} ፎቶዎች', feeFree: '0% ነፃ',
  labelListings: 'ማስታወቂያዎች', labelPhotos: 'ፎቶዎች', labelFee: 'የጥበቃ ክፍያ', labelBoost: 'ታይነት',
  featuresIncluded: 'ምን ተካትቷል፦', currentBtn: 'አሁን ያለዎት ዕቅድ',
  upgradePro: 'ወደ ፕሮ ያሻሽሉ ({price}/በወር)', upgradeStarter: 'ወደ ስታርተር ያሻሽሉ ({price}/በወር)', switchFree: 'ወደ ነፃ ይቀይሩ',
  matrixTitle: 'ዕቅዶችን ያወዳድሩ', matrixSub: 'ነፃ፣ ስታርተር እና ፕሮ ጎን ለጎን።', colFeature: 'አገልግሎት',
  rowListings: 'ንቁ ማስታወቂያዎች', rowPhotos: 'ፎቶ ለአንድ ዕቃ', rowBadge: 'የሻጭ ምልክት', rowFee: 'የጥበቃ ክፍያ', rowBoost: 'ታይነት', rowSupport: 'ድጋፍ',
  footerPay: 'በቴሌብር፣ በንግድ ባንክ ብር፣ በቻፓ ወይም በአዋሽ ባንክ ይክፈሉ። በማንኛውም ጊዜ ይቀይሩ ወይም ይሰርዙ።', close: 'ዝጋ',
  demo: 'የሙከራ ሁኔታ፦ ዕቅዶች ወዲያውኑ ይጀምራሉ፤ እውነተኛ ክፍያ አይወሰድም።',
  faqTitle: 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች',
  q1: 'በማንኛውም ጊዜ ማሻሻል ወይም ማውረድ እችላለሁ?', a1: 'አዎ። በማንኛውም ጊዜ በነፃ፣ ስታርተር እና ፕሮ መካከል መቀያየር ይችላሉ። ለውጡ ወዲያውኑ ይተገበራል።',
  q2: 'ፎቶዎቼ እንዴት ይጠበቃሉ?', a2: 'የሚጭኑት ፎቶ ሁሉ የአጎዛ ምልክት ይደረግበታል፤ ገዢዎች ዕቃውን በግልጽ ያያሉ፣ ፎቶዎችዎም የእርስዎ ሆነው ይቆያሉ።',
  q3: 'በቴሌብር ወይም በንግድ ባንክ ብር እንዴት እከፍላለሁ?', a3: 'ስልክ ቁጥርዎን ወይም የዋሌት መለያዎን ያስገቡና ያረጋግጡ። ክፍያው ከተረጋገጠ በኋላ ዕቅድዎ ይጀምራል።',
  guaranteeTitle: 'የገዢና የሻጭ ጥበቃ', guaranteeBody: 'ዕቃው በአካል እስኪመረመር ድረስ አጎዛ የገዢውን ክፍያ ይይዛል፤ ሁለቱም ወገኖች ይጠበቃሉ።',
  postAd: '+ አሁን ማስታወቂያ ይለጥፉ', back: 'ወደ ገበያው ተመለስ',
};

const ui_ti: DeepPartial<PlansUi> = {
  modalTitle: 'መደባት ሸየጥትን ዋጋን', modalSub: 'ንሸየጥትን ነጋዶን ኣብ መላእ ኢትዮጵያ ቀሊል ወርሓዊ መደባት።',
  pageBadge: 'መደባትን ዋጋን', pageTitle: 'ንንግድኻ ዝሰማማዕ መደብ ምረጽ',
  pageSub: 'ካብ ሓሓሊፉ ዝሸጡ ክሳብ ዓበይቲ ነጋዶ፣ ወርሓዊ መደብ ምረጽ፤ ኣብ ዝደለኻዮ እዋን ቀይር።',
  currentLabel: 'ሕጂ ዘለካ መደብ፦', currentActive: 'መደብ {plan}',
  checkoutTitle: 'ናብ {name} ኣማዕቅብ', amountDue: 'ዝኽፈል መጠን፦', perMonth: '/ ብወር', cancel: 'ሰርዝ',
  payLabel: 'መገዲ ክፍሊት ምረጽ', instant: 'ብቕልጡፍ', cbeApp: 'ኣፕ ንግዲ ባንክ', card: 'ቪዛ / ማስተርካርድ', awashApp: 'ኣፕ ኣዋሽ',
  accountLabel: 'ቁጽሪ ተሌፎን ወይ ዋሌት', processing: 'ብ{method} ክፍሊት ይካየድ ኣሎ…', activate: '{name} ኣንቅሕ · {price}', activated: 'መደብ ተጀሚሩ፦ {name}',
  recommended: 'ዝምከር', fullFeatures: 'ምሉእ ኣገልግሎት', freeForever: 'ንሓዋሩ ነጻ',
  unlimited: 'ዘይተወሰነ', listings: '{count} መወዓውዒታት', photos: '{count} ፎቶታት', feeFree: '0% ነጻ',
  labelListings: 'መወዓውዒታት', labelPhotos: 'ፎቶታት', labelFee: 'ክፍሊት ሓለዋ', labelBoost: 'ዕዙዝነት',
  featuresIncluded: 'እንታይ ተሓቊፉ፦', currentBtn: 'ሕጂ ዘለካ መደብ',
  upgradePro: 'ናብ ፕሮ ኣማዕቅብ ({price}/ብወር)', upgradeStarter: 'ናብ ስታርተር ኣማዕቅብ ({price}/ብወር)', switchFree: 'ናብ ነጻ ቀይር',
  matrixTitle: 'መደባት ኣወዳድር', matrixSub: 'ነጻ፣ ስታርተርን ፕሮን ጎኒ ንጎኒ።', colFeature: 'ኣገልግሎት',
  rowListings: 'ንጡፋት መወዓውዒታት', rowPhotos: 'ፎቶ ን1 ኣቕሓ', rowBadge: 'ምልክት ሸያጢ', rowFee: 'ክፍሊት ሓለዋ', rowBoost: 'ዕዙዝነት', rowSupport: 'ሓገዝ',
  footerPay: 'ብቴሌብር፣ ንግዲ ባንክ ብር፣ ቻፓ ወይ ኣዋሽ ባንክ ክፈል። ኣብ ዝኾነ እዋን ቀይር ወይ ሰርዝ።', close: 'ዕጸው',
  demo: 'ናይ ፈተነ ኩነት፦ መደባት ብቕልጡፍ ይጅምሩ፤ ሓቀኛ ክፍሊት ኣይወሰድን።',
  faqTitle: 'ተደጋጋሚ ሕቶታት',
  q1: 'ኣብ ዝኾነ እዋን ከማዕቅብ ወይ ከውርድ እኽእል ዶ?', a1: 'እወ። ኣብ ዝኾነ እዋን ኣብ መንጎ ነጻ፣ ስታርተርን ፕሮን ክትቅይር ትኽእል። ለውጢ ብቕልጡፍ ይሰርሕ።',
  q2: 'ፎቶታተይ ብኸመይ ይሕለዉ?', a2: 'ዘጽዓንካዮ ፎቶ ኩሉ ብምልክት ኣጎዛ ይሕተም፤ ዓደግቲ ነቲ ኣቕሓ ብንጹር የርእዩ፣ ፎቶታትካ ድማ ናትካ ይጸንሑ።',
  q3: 'ብቴሌብር ወይ ንግዲ ባንክ ብር ብኸመይ ኽፈል?', a3: 'ቁጽሪ ተሌፎንካ ወይ መለለዪ ዋሌትካ ኣእቱ ኣረጋግጽ። ክፍሊት ምስ ተረጋገጸ መደብካ ይጅምር።',
  guaranteeTitle: 'ሓለዋ ዓዳግን ሸያጢን', guaranteeBody: 'እቲ ኣቕሓ ብኣካል ክሳብ ዝምርመር ኣጎዛ ክፍሊት ዓዳጊ ይሕዝ፤ ክልቲኦም ወገናት ይሕለዉ።',
  postAd: '+ ሕጂ መወዓውዒ ለጥፍ', back: 'ናብ ዕዳጋ ተመለስ',
};

const ui_om: DeepPartial<PlansUi> = {
  modalTitle: 'Karoora gurgurtootaa fi gatii', modalSub: "Karoora ji'aa salphaa gurgurtoota fi daldaltoota Itoophiyaa guutuuf.",
  pageBadge: 'Karoora fi gatii', pageTitle: 'Karoora daldala keetiif ta’u filadhu',
  pageSub: "Gurgurtoota yeroo yeroo irraa hanga daldaltoota gurguddootti, karoora ji'aa filadhu; yeroo barbaadde jijjiiri.",
  currentLabel: 'Karoora ammaa kee:', currentActive: 'Karoora {plan}',
  checkoutTitle: 'Gara {name} guddisi', amountDue: 'Hanga kaffalamu:', perMonth: "/ ji'a", cancel: 'Haqi',
  payLabel: 'Mala kaffaltii filadhu', instant: 'Battaluma', cbeApp: 'Appii CBE', card: 'Visa / Mastercard', awashApp: 'Appii Awash',
  accountLabel: 'Lakkoofsa bilbilaa ykn akaawuntii waalet', processing: 'Kaffaltii {method} tiin raawwachaa jira…', activate: '{name} hojii irra oolchi · {price}', activated: 'Karoorri hojii irra oolameera: {name}',
  recommended: 'Kan gorfamu', fullFeatures: 'Tajaajila guutuu', freeForever: 'yeroo hundaa bilisa',
  unlimited: 'Daangaa hin qabu', listings: 'Beeksisota {count}', photos: 'Suuraawwan {count}', feeFree: '0% bilisa',
  labelListings: 'Beeksisota', labelPhotos: 'Suuraawwan', labelFee: 'Kaffaltii eegumsaa', labelBoost: 'Mul’achuu',
  featuresIncluded: 'Kan hammatame:', currentBtn: 'Karoora ammaa kee',
  upgradePro: "Gara Pro guddisi ({price}/ji'a)", upgradeStarter: "Gara Starter guddisi ({price}/ji'a)", switchFree: 'Gara Bilisaatti jijjiiri',
  matrixTitle: 'Karoora wal-bira qabi', matrixSub: 'Bilisaa, Starter fi Pro cinaa cinaan.', colFeature: 'Tajaajila',
  rowListings: 'Beeksisota hojii irra jiran', rowPhotos: 'Suuraa meeshaa tokkoof', rowBadge: 'Mallattoo gurgurtaa', rowFee: 'Kaffaltii eegumsaa', rowBoost: 'Mul’achuu', rowSupport: 'Deeggarsa',
  footerPay: 'Telebirr, CBE Birr, Chapa ykn Awash Bank tiin kaffali. Yeroo kamiyyuu jijjiiri ykn haqi.', close: 'Cufi',
  demo: 'Haala yaalii: karoorri battaluma hojii irra oola; kaffaltiin dhugaa hin fudhatamu.',
  faqTitle: 'Gaaffilee yeroo baay’ee gaafataman',
  q1: 'Yeroo kamiyyuu guddisuu ykn gad buusuu nan danda’aa?', a1: 'Eeyyee. Yeroo kamiyyuu Bilisaa, Starter fi Pro gidduutti jijjiiruu dandeessa. Jijjiiramni battaluma hojii irra oola.',
  q2: 'Suuraan koo akkamitti eegama?', a2: 'Suuraan ati olkaa’uu hundi mallattoo Agoza qabata; bitattoonni meeshaa sirriitti arguu danda’u, suuraan kee immoo kan kee ta’ee hafa.',
  q3: 'Telebirr ykn CBE Birr tiin akkamitti kaffala?', a3: 'Lakkoofsa bilbilaa ykn waalet kee galchiitii mirkaneessi. Kaffaltiin erga mirkanaa’ee booda karoorri kee hojii irra oola.',
  guaranteeTitle: 'Eegumsa bitaa fi gurgurtaa', guaranteeBody: 'Agoza hanga meeshaan qaamaan ilaalamutti kaffaltii bitaa qaba; gama lamaanuu ni eegamu.',
  postAd: '+ Amma beeksisa maxxansi', back: 'Gara gabaatti deebi’i',
};

const ui_so: DeepPartial<PlansUi> = {
  modalTitle: 'Qorshayaasha iibiyaasha & qiimaha', modalSub: 'Qorshayaal bille ah oo fudud oo loogu talagalay iibiyeyaasha iyo ganacsatada Itoobiya oo dhan.',
  pageBadge: 'Qorshayaal & qiimo', pageTitle: 'Dooro qorshaha ku habboon ganacsigaaga',
  pageSub: 'Laga bilaabo iibiyeyaasha mar-mar ah ilaa ganacsatada waaweyn, dooro qorshe bille ah oo beddel mar kasta oo aad rabto.',
  currentLabel: 'Qorshahaaga hadda:', currentActive: 'Qorshaha {plan}',
  checkoutTitle: 'U kordhi {name}', amountDue: 'Qaddarka la bixinayo:', perMonth: '/ bil', cancel: 'Jooji',
  payLabel: 'Dooro habka lacag bixinta', instant: 'Isla markiiba', cbeApp: 'App-ka CBE', card: 'Visa / Mastercard', awashApp: 'App-ka Awash',
  accountLabel: 'Lambarka taleefanka ama akoonka wallet-ka', processing: 'Lacag bixinta {method} ayaa socota…', activate: 'Hawlgeli {name} · {price}', activated: 'Qorshaha waa la hawlgeliyey: {name}',
  recommended: 'La talinayo', fullFeatures: 'Adeeg dhamaystiran', freeForever: 'weligii bilaash',
  unlimited: 'Aan xad lahayn', listings: '{count} xayeysiis', photos: '{count} sawir', feeFree: '0% bilaash',
  labelListings: 'Xayeysiisyo', labelPhotos: 'Sawirro', labelFee: 'Khidmadda ilaalinta', labelBoost: 'Muuqaal',
  featuresIncluded: 'Waxa ku jira:', currentBtn: 'Qorshahaaga hadda',
  upgradePro: 'U kordhi Pro ({price}/bil)', upgradeStarter: 'U kordhi Starter ({price}/bil)', switchFree: 'U beddel Bilaash',
  matrixTitle: 'Isbarbar dhig qorshayaasha', matrixSub: 'Bilaash, Starter iyo Pro dhinac-dhinac.', colFeature: 'Adeeg',
  rowListings: 'Xayeysiisyada firfircoon', rowPhotos: 'Sawirro alaab kasta', rowBadge: 'Calaamadda iibiyaha', rowFee: 'Khidmadda ilaalinta', rowBoost: 'Muuqaal', rowSupport: 'Taageero',
  footerPay: 'Ku bixi Telebirr, CBE Birr, Chapa ama Awash Bank. Beddel ama jooji mar kasta.', close: 'Xir',
  demo: 'Habka tijaabada: qorshayaasha isla markiiba ayay shaqeeyaan; lacag dhab ah lama qaadayo.',
  faqTitle: 'Su’aalaha inta badan la weydiiyo',
  q1: 'Ma kordhin karaa ama dhimi karaa mar kasta?', a1: 'Haa. Waxaad u beddeli kartaa Bilaash, Starter iyo Pro mar kasta. Isbeddelku isla markiiba ayuu dhaqan galaa.',
  q2: 'Sidee loo ilaaliyaa sawirradayda?', a2: 'Sawir kasta oo aad soo geliso waxaa lagu dhejiyaa calaamadda Agoza, si iibsadayaashu alaabta u arkaan sawirradaaduna adiga kuu hadhaan.',
  q3: 'Sidee ugu bixiyaa Telebirr ama CBE Birr?', a3: 'Geli lambarka taleefankaaga ama wallet-kaaga oo xaqiiji. Qorshahaaga waa la hawlgelinayaa marka lacagta la xaqiijiyo.',
  guaranteeTitle: 'Ilaalinta iibsadaha iyo iibiyaha', guaranteeBody: 'Agoza waxay hayaan lacagta iibsadaha ilaa alaabta si toos ah loo baaro, sidaas darteed labada dhinac way ammaan yihiin.',
  postAd: '+ Hadda dhig xayeysiis', back: 'Ku laabo suuqa',
};

export const PLANS_UI: { en: PlansUi } & Record<Exclude<Language, 'en'>, DeepPartial<PlansUi>> = { en: ui_en, am: ui_am, ti: ui_ti, om: ui_om, so: ui_so };

const T: Record<Exclude<Language, 'en'>, Record<string, DeepPartial<PlanText>>> = {
  am: {
    free: { name: 'ነፃ', headline: 'ለአልፎ አልፎ ሻጮችና ለገዢዎች መሠረታዊ መሣሪያዎች።', badge: 'መደበኛ ተጠቃሚ', visibilityBoost: 'መደበኛ ታይነት', supportLevel: 'የማኅበረሰብ ድጋፍ',
      features: ['እስከ 3 ንቁ ማስታወቂያዎች','በአንድ ማስታወቂያ 1 ፎቶ ከአጎዛ ምልክት ጋር','መደበኛ ውይይትና ድርድር','በአዲስ አበባ 10 የተረጋገጡ የልውውጥ ማዕከላት','መሠረታዊ የገዢ ጥበቃ','የተገደበ የዋጋ ንጽጽር','የታመነ ነጋዴ ምልክት','በምድብ ዝርዝር ቅድሚያ ቦታ','የኤስኤምኤስ እና ኢሜይል ማሳወቂያ','0% የመድረክ ክፍያ','የፕሮ የወርቅ ዘውድ እና የሱቅ ገጽ'] },
    starter: { name: 'ስታርተር', headline: 'ለሚያድጉ ሻጮችና ንቁ ነጋዴዎች የተመረጡ ተጨማሪ አገልግሎቶች።', badge: 'የታመነ ነጋዴ', visibilityBoost: '2 እጥፍ ቅድሚያ', supportLevel: 'የኢሜይል እና ዋትስአፕ ድጋፍ (በ4 ሰዓት ውስጥ)',
      features: ['እስከ 15 ንቁ ማስታወቂያዎች','በአንድ ማስታወቂያ እስከ 4 ጥራት ያላቸው ፎቶዎች','በማስታወቂያ ላይ የ"የታመነ ነጋዴ" ምልክት','በምድብ ዝርዝርና ፍለጋ 2 እጥፍ ቅድሚያ','የገበያ ዋጋ ንጽጽርና የዋጋ ምክር','በወር 50 የኤስኤምኤስ እና ኢሜይል ማሳወቂያዎች','የ40% ቅናሽ የመድረክ ክፍያ (1.5% ከ2.5% ይልቅ)','ሁሉንም የልውውጥ ማዕከላት መጠቀም','የተደጋገሙ ማስታወቂያዎችና ፎቶዎች ፍተሻ','የመነሻ ገጽ ልዩ ባነር','ያልተገደበ ማስታወቂያዎች','0% የመድረክ ኮሚሽን'] },
    pro: { name: 'ፕሮ ነጋዴ', headline: 'ለትልልቅ ነጋዴዎች፣ ሱቆችና ሻጮች ሙሉ አገልግሎት።', badge: 'ፕሮ ነጋዴ ወርቅ', visibilityBoost: '5 እጥፍ ልዩ ቦታ', supportLevel: 'ልዩ የስልክ ድጋፍና የመለያ አስተዳዳሪ',
      features: ['ያልተገደበ ንቁ ማስታወቂያዎች','እስከ 10 ከፍተኛ ጥራት ፎቶዎች ከተረጋገጠ ምልክት ጋር','የ"ፕሮ ነጋዴ" የወርቅ ዘውድ ምልክት','በመነሻ ገጽና በምድብ 5 እጥፍ ልዩ ቦታ','ሙሉ የገበያ ዋጋ መረጃ','በሁሉም ግብይቶች 0% የመድረክ ክፍያ','ያልተገደበ የኤስኤምኤስ፣ ቴሌግራምና ኢሜይል ማሳወቂያ','የላቀ የፎቶ ጥበቃና የተደጋገመ ማስታወቂያ ጋሻ','የነጋዴ ትንታኔ፦ እይታዎች፣ ተሳትፎና የገዢ ፍላጎት','ልዩ የስልክ ድጋፍና ፈጣን የክርክር መፍትሄ','በአጎዛ የራስዎ የሱቅ ገጽ'] },
  },
  ti: {
    free: { name: 'ነጻ', headline: 'ንሓሓሊፉ ሸየጥትን ዓደግትን መሰረታዊ መሳርሒታት።', badge: 'ልሙድ ተጠቃሚ', visibilityBoost: 'ልሙድ ዕዙዝነት', supportLevel: 'ሓገዝ ማሕበረሰብ',
      features: ['ክሳብ 3 ንጡፋት መወዓውዒታት','1 ፎቶ ን1 መወዓውዒ ምስ ምልክት ኣጎዛ','ልሙድ ዕላልን ዋጋ ምዕዳግን','ኣብ ኣዲስ ኣበባ 10 ዝተረጋገጹ ማእከላት ምልውዋጥ','መሰረታዊ ሓለዋ ዓዳጊ','ደረት ዘለዎ ኣወዳድሮ ዋጋ','ምልክት ዝኣመነ ነጋዳይ','ቀዳምነት ኣብ ዝርዝር ምድብ','መዘኻኸሪ ኤስኤምኤስን ኢመይልን','0% ክፍሊት መድረኽ','ወርቃዊ ዘውዲ ፕሮን ገጽ ድኳንን'] },
    starter: { name: 'ስታርተር', headline: 'ንዝዓብዩ ሸየጥትን ንጡፋት ነጋዶን ዝተመረጹ ተወሳኺ ኣገልግሎታት።', badge: 'ዝኣመነ ነጋዳይ', visibilityBoost: '2 ዕጽፊ ቀዳምነት', supportLevel: 'ሓገዝ ኢመይልን ዋትስኣፕን (ኣብ 4 ሰዓታት)',
      features: ['ክሳብ 15 ንጡፋት መወዓውዒታት','ክሳብ 4 ብልዑል ጽሬት ዘለዎም ፎቶታት ን1 መወዓውዒ','ምልክት "ዝኣመነ ነጋዳይ" ኣብ መወዓውዒ','2 ዕጽፊ ቀዳምነት ኣብ ዝርዝር ምድብን ድለያን','ኣወዳድሮ ዋጋ ዕዳጋን ምኽሪ ዋጋን','50 መዘኻኸሪ ኤስኤምኤስን ኢመይልን ብወር','40% ቅናሽ ክፍሊት መድረኽ (1.5% ኣብ ክንድ 2.5%)','ኩሉ ማእከላት ምልውዋጥ ምጥቃም','ምርምራ ተደጋጋሚ መወዓውዒታትን ፎቶታትን','ፍሉይ ባነር ኣብ መእተዊ ገጽ','ዘይተወሰኑ መወዓውዒታት','0% ኮሚሽን መድረኽ'] },
    pro: { name: 'ፕሮ ነጋዳይ', headline: 'ንዓበይቲ ነጋዶ፣ ድኳናትን ኣካይዲ መካይንን ምሉእ ኣገልግሎት።', badge: 'ፕሮ ነጋዳይ ወርቂ', visibilityBoost: '5 ዕጽፊ ፍሉይ ቦታ', supportLevel: 'ፍሉይ ሓገዝ ብተሌፎንን ኣመሓዳሪ ሕሳብን',
      features: ['ዘይተወሰኑ ንጡፋት መወዓውዒታት','ክሳብ 10 ብልዑል ጽሬት ፎቶታት ምስ ዝተረጋገጸ ምልክት','ምልክት "ፕሮ ነጋዳይ" ወርቃዊ ዘውዲ','5 ዕጽፊ ፍሉይ ቦታ ኣብ መእተዊን ምድባትን','ምሉእ ሓበሬታ ዋጋ ዕዳጋ','0% ክፍሊት መድረኽ ኣብ ኩሉ ዕዳጋታት','ዘይተወሰነ መዘኻኸሪ ኤስኤምኤስ፣ ቴሌግራምን ኢመይልን','ዝመጠቐ ሓለዋ ፎቶን ኩናት ተደጋጋሚ መወዓውዒን','ትንተና ነጋዳይ፦ ርእይቶታት፣ ተሳትፎን ድሌት ዓዳጊን','ፍሉይ ሓገዝ ብተሌፎንን ቅልጡፍ ፍታሕ ክርክርን','ናይ ገዛእ ርእስኻ ገጽ ድኳን ኣብ ኣጎዛ'] },
  },
  om: {
    free: { name: 'Bilisaa', headline: 'Meeshaalee bu’uuraa gurgurtoota yeroo yeroo fi bitattootaaf.', badge: 'Fayyadamaa idilee', visibilityBoost: 'Mul’achuu idilee', supportLevel: 'Deeggarsa hawaasaa',
      features: ['Hanga beeksisota hojii irra jiran 3','Suuraa 1 beeksisa tokkoof mallattoo Agoza waliin','Haasaa fi gatii dhimsuu idilee','Wiirtuuwwan jijjiirraa mirkanaa’an 10 Finfinnee keessatti','Eegumsa bitaa bu’uuraa','Wal-bira qabiinsa gatii daangeffame','Mallattoo daldalaa amanamaa','Dursa tarree ramaddii keessatti','Beeksisa SMS fi imeelii','Kaffaltii waltajjii 0%','Gonfoo warqee Pro fi fuula suuqaa'] },
    starter: { name: 'Starter', headline: 'Tajaajila dabalataa filatame gurgurtoota guddachaa fi daldaltoota hojjetaniif.', badge: 'Daldalaa amanamaa', visibilityBoost: 'Dursa 2 bifa', supportLevel: 'Deeggarsa imeelii fi WhatsApp (sa’aatii 4 keessatti)',
      features: ['Hanga beeksisota hojii irra jiran 15','Hanga suuraa qulqullina olaanaa 4 beeksisa tokkoof','Mallattoo "Daldalaa amanamaa" beeksisa irratti','Dursa 2 bifa tarree ramaddii fi barbaacha keessatti','Wal-bira qabiinsa gatii gabaa fi gorsa gatii','Beeksisa SMS fi imeelii 50 ji’a tokkoof','Kaffaltii waltajjii 40% hir’ate (1.5% 2.5% mannaa)','Wiirtuuwwan jijjiirraa hunda fayyadamuu','Sakatta’a beeksisaa fi suuraa irra deddeebi’ee','Baanera addaa fuula jalqabaa','Beeksisota daangaa hin qabne','Kaffaltii komiishinii waltajjii 0%'] },
    pro: { name: 'Daldalaa Pro', headline: 'Tajaajila guutuu daldaltoota gurguddoo, suuqaa fi dhaabbilee konkolaataaf.', badge: 'Daldalaa Pro Warqee', visibilityBoost: 'Bakka addaa 5 bifa', supportLevel: 'Deeggarsa bilbilaa addaa fi bulchaa herregaa',
      features: ['Beeksisota hojii irra jiran daangaa hin qabne','Hanga suuraa qulqullina olaanaa 10 mallattoo mirkanaa’e waliin','Mallattoo gonfoo warqee "Daldalaa Pro"','Bakka addaa 5 bifa fuula jalqabaa fi ramaddii keessatti','Odeeffannoo gatii gabaa guutuu','Kaffaltii waltajjii 0% daldala hundarratti','Beeksisa SMS, Telegram fi imeelii daangaa hin qabne','Eegumsa suuraa olaanaa fi gaachana irra deddeebi’uu','Xiinxala daldalaa: ilaalcha, hirmaannaa fi fedhii bitaa','Deeggarsa bilbilaa addaa fi furmaata falmii saffisaa','Fuula suuqaa mataa kee Agoza irratti'] },
  },
  so: {
    free: { name: 'Bilaash', headline: 'Qalab aasaasi ah oo loogu talagalay iibiyeyaasha mar-mar ah iyo iibsadayaasha.', badge: 'Isticmaale caadi ah', visibilityBoost: 'Muuqaal caadi ah', supportLevel: 'Taageero bulsho',
      features: ['Ilaa 3 xayeysiis oo firfircoon','1 sawir xayeysiis kasta oo leh calaamadda Agoza','Sheeko iyo gorgortan caadi ah','10 xarumood oo is-weydaarsi oo la xaqiijiyey Addis Ababa','Ilaalin aasaasi ah oo iibsadaha ah','Isbarbardhigga qiimaha oo xaddidan','Calaamadda ganacsade la aamini karo','Mudnaan liiska qaybta','Ogeysiisyada SMS iyo iimaylka','0% khidmadda madasha','Taaj dahab ah oo Pro ah iyo bogga dukaanka'] },
    starter: { name: 'Starter', headline: 'Adeegyo dheeraad ah oo la doortay oo loogu talagalay iibiyeyaasha koraya iyo ganacsatada firfircoon.', badge: 'Ganacsade la aamini karo', visibilityBoost: 'Mudnaan 2 jeer ah', supportLevel: 'Taageero iimayl iyo WhatsApp (4 saacadood gudahood)',
      features: ['Ilaa 15 xayeysiis oo firfircoon','Ilaa 4 sawir oo tayo sare leh xayeysiis kasta','Calaamadda "Ganacsade la aamini karo" xayeysiisyada','Mudnaan 2 jeer ah liiska qaybta iyo raadinta','Isbarbardhigga qiimaha suuqa iyo talo qiimeed','50 ogeysiis SMS iyo iimayl bishii','40% dhimis khidmadda madasha (1.5% halkii 2.5%)','Isticmaalka dhammaan xarumaha is-weydaarsiga','Baarista xayeysiisyada iyo sawirrada soo noqnoqda','Boodh gaar ah bogga hore','Xayeysiisyo aan xad lahayn','0% komishanka madasha'] },
    pro: { name: 'Ganacsade Pro', headline: 'Adeeg dhamaystiran oo loogu talagalay ganacsatada waaweyn, dukaamada iyo wakiilada gaadiidka.', badge: 'Ganacsade Pro Dahab', visibilityBoost: 'Boos gaar ah 5 jeer', supportLevel: 'Taageero telefoon gaar ah iyo maamule akoon',
      features: ['Xayeysiisyo firfircoon oo aan xad lahayn','Ilaa 10 sawir oo tayo sare leh oo leh calaamad la xaqiijiyey','Calaamadda taajka dahabka ah ee "Ganacsade Pro"','Boos gaar ah 5 jeer bogga hore iyo qaybaha','Macluumaad buuxa oo qiimaha suuqa','0% khidmadda madasha dhammaan wax-iskaga-kaalmaynta','Ogeysiisyo SMS, Telegram iyo iimayl oo aan xad lahayn','Ilaalin sawir oo horumarsan iyo gaashaan ka dhan ah soo noqnoqda','Falanqayn ganacsade: aragtida, ka qaybgalka iyo xiisaha iibsadayaasha','Taageero telefoon gaar ah iyo xallinta khilaafka degdegga ah','Bog dukaan oo adiga kuu gaar ah Agoza'] },
  },
};
export function getPlanText(plan: SubscriptionPlan, lang: Language): PlanText {
  const base: PlanText = {
    name: plan.name, headline: plan.headline, badge: plan.badge,
    visibilityBoost: plan.visibilityBoost, supportLevel: plan.supportLevel,
    features: plan.features.map((f) => f.text),
  };
  if (lang === 'en') return base;
  const o = T[lang as Exclude<Language, 'en'>]?.[plan.id];
  if (!o) return base;
  const features = o.features && o.features.length === base.features.length ? (o.features as string[]) : base.features;
  return { ...base, ...(o as Partial<PlanText>), features };
}

export function getPlansUi(lang: Language): PlansUi {
  return lang === 'en' ? PLANS_UI.en : deepMerge(PLANS_UI.en, PLANS_UI[lang]);
}
