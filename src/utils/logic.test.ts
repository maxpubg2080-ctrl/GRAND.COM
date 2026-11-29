import test from 'node:test';
import assert from 'node:assert/strict';
import { filterTours } from './tourFilters';
import { validateBookingForm, buildTelegramInquiryUrl, resolveAdminForDestination } from './booking';
import { generateAssistantReply } from './assistantChat';
import { parseLegacyApiTours } from './legacyTourApi';
import { STATIC_TOURS } from '../data/tours';
import { VISA_DESTINATIONS } from '../data/visas';
import { TOUR_PACKAGE_COUNTRIES } from '../data/tourPackages';
import { TESTIMONIALS } from '../data/testimonials';
import { EGYPT_SERVICES } from '../data/egyptServices';
import { ASSET_INVENTORY } from '../config/assets';
import { OFFICE_MAP_LINKS } from '../config/socialLinks';
import { CUSTOM_BG_PRESETS, isHexColorDark, isValidHexColor } from './themeAppearance';

test('STATIC_TOURS has 4 core cards (Tour Packages, Turkey, Dubai, Egypt) departing Toshkent/Andijon', () => {
  assert.equal(STATIC_TOURS.length, 4);
  const bySearch = filterTours(STATIC_TOURS, { searchQuery: 'Andijon', country: 'all', category: 'all' }, 'uz');
  assert.equal(bySearch.length, 4);

  const turkeyOnly = filterTours(STATIC_TOURS, { searchQuery: '', country: 'turkey', category: 'all' }, 'uz');
  assert.equal(turkeyOnly.length, 1);
  assert.equal(turkeyOnly[0]?.id, 'turkey-tours');
});

test('VISA_DESTINATIONS includes all 21 requested visa countries with 3 featured on main section and 20 photography assets', () => {
  assert.equal(VISA_DESTINATIONS.length, 21);
  const featured = VISA_DESTINATIONS.filter((v) => v.featuredOnMain);
  assert.equal(featured.length, 3);

  const withRealImages = VISA_DESTINATIONS.filter((v) => Boolean(v.imageUrl));
  assert.equal(withRealImages.length, 20);

  const ids = VISA_DESTINATIONS.map((v) => v.id);
  for (const required of [
    'sri-lanka',
    'georgia',
    'tajikistan',
    'azerbaijan',
    'russia',
    'thailand',
    'egypt-visa',
    'cambodia',
    'laos',
    'vietnam',
    'saudia',
    'ethiopia',
    'morocco',
    'montserrat',
    'myanmar',
    'india',
    'uzbekistan',
    'pakistan',
    'bahrain',
    'indonesia',
    'madagascar',
  ] as const) {
    assert.ok(ids.includes(required), `Missing visa country: ${required}`);
  }
});

test('themeAppearance validates hex backgrounds and detects light/dark contrast accurately', () => {
  assert.equal(CUSTOM_BG_PRESETS.length, 5);
  assert.equal(isValidHexColor('#04091A'), true);
  assert.equal(isValidHexColor('invalid'), false);
  assert.equal(isHexColorDark('#04091A'), true);
  assert.equal(isHexColorDark('#F4EFE6'), false);
});

test('ASSET_INVENTORY.brandBlueLogo and OFFICE_MAP_LINKS match requested brand & office locations', () => {
  assert.equal(ASSET_INVENTORY.brandBlueLogo, './assets/aistudio/image_67ebdf4d.png');
  assert.equal(OFFICE_MAP_LINKS.googleAndijon, 'https://maps.app.goo.gl/NvxacjcDy9HADey46?g_st=it');
  assert.equal(OFFICE_MAP_LINKS.yandexAndijon, 'https://yandex.uz/maps/org/grand_turan_tour/218181818162/');
  assert.equal(
    OFFICE_MAP_LINKS.yandexToshkent,
    'https://yandex.uz/maps/org/grand_turan/83346870092?si=87c3j2w3p73dw6hu6uhk6jgyuw'
  );
});

test('TOUR_PACKAGE_COUNTRIES contains 12 countries all with real image assets and EGYPT_SERVICES contains 3 services', () => {
  assert.equal(TOUR_PACKAGE_COUNTRIES.length, 12);
  for (const pkg of TOUR_PACKAGE_COUNTRIES) {
    assert.ok(pkg.imageUrl && pkg.imageUrl.length > 0, `Missing tour package image for ${pkg.id}`);
  }
  assert.equal(EGYPT_SERVICES.length, 3);
  assert.ok(EGYPT_SERVICES.some((s) => s.id === 'cairo-invitation'));
});

test('Muhammadyaqub testimonial role is updated to Client instead of Developer', () => {
  const review = TESTIMONIALS.find((item) => item.id === 'muhammadyaqub');
  assert.ok(review);
  assert.equal(review.role.uz, 'Grand Turan mijoz');
  assert.equal(review.role.ru, 'Клиент Grand Turan');
  assert.equal(review.role.en, 'Grand Turan Client');
  assert.equal(review.role.ar, 'عميل غراند توران');
});

test('resolveAdminForDestination routes each direction to the assigned specialist admin', () => {
  assert.equal(resolveAdminForDestination('Tur paketlar (12+ davlat)').telegramHandle, '@GrandTuran_Abdurahmon');
  assert.equal(resolveAdminForDestination("Turkiya bo'ylab sayohat").telegramHandle, '@GrandTuran_Mutasim');
  assert.equal(resolveAdminForDestination('Dubayga sayohatlar').telegramHandle, '@GrandTuran_Mutasim');
  assert.equal(resolveAdminForDestination("Misr (Sayohat, Viza, Qohiraga chaqiruv qog'ozi)").telegramHandle, '@Shamsiddin_GrandTuran');
  assert.equal(resolveAdminForDestination('Viza xizmatlari (21 davlat)').telegramHandle, '@GrandTuran_Umar');
});

test('buildTelegramInquiryUrl encodes message to the exact routed admin t.me handle', () => {
  const visaUrl = buildTelegramInquiryUrl(
    {
      fullName: 'MAX Pubg',
      phone: '+998774185757',
      destination: 'Viza xizmatlari (21 davlat)',
      travelers: '3',
      preferredDate: '',
      message: 'Toshkent',
    },
    'uz'
  );
  assert.ok(visaUrl.startsWith('https://t.me/GrandTuran_Umar?text='));

  const egyptUrl = buildTelegramInquiryUrl(
    {
      fullName: 'MAX Pubg',
      phone: '+998774185757',
      destination: "Misr (Sayohat, Viza, Qohiraga chaqiruv qog'ozi)",
      travelers: '2',
      preferredDate: '',
      message: '',
    },
    'uz'
  );
  assert.ok(egyptUrl.startsWith('https://t.me/Shamsiddin_GrandTuran?text='));
});

test('validateBookingForm catches invalid inputs and parseLegacyApiTours sanitizes malformed rows', () => {
  const errors = validateBookingForm(
    {
      fullName: 'A',
      phone: '123',
      destination: '',
      travelers: '0',
      preferredDate: '',
      message: '',
    },
    {
      fullNameRequired: 'Name required',
      phoneRequired: 'Phone required',
      phoneInvalid: 'Phone invalid',
      destinationRequired: 'Destination required',
      travelersInvalid: 'Travelers invalid',
    }
  );
  assert.equal(errors.fullName, 'Name required');
  assert.equal(errors.phone, 'Phone invalid');
  assert.equal(errors.destination, 'Destination required');
  assert.equal(errors.travelers, 'Travelers invalid');

  const parsed = parseLegacyApiTours([
    { img: 'javascript:alert(1)', title: 'UnsafeImg', desc: 'SkipImg', price: '100' },
    { img: 'https://grandturan.com/uploads/test.jpg', title: 'Istanbul', desc: 'City', price: '550' },
    { title: '', desc: 'Missing title' },
  ]);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0]?.imageUrl, null);
  assert.equal(parsed[1]?.priceLabel, '$550');
});

test('generateAssistantReply provides smart admin details, phonetic aliases, dual Tour+Visa guidance, and menu actions', () => {
  const greeting = generateAssistantReply('Salom', 'uz');
  assert.ok(greeting.actions.some((a) => a.actionType === 'openTourPackages'));
  assert.ok(greeting.actions.some((a) => a.actionType === 'openVisaMenu'));

  const sriLanka = generateAssistantReply('Shri Lanka viza kerak', 'uz');
  assert.ok(sriLanka.text.includes('Umar'));
  assert.ok(sriLanka.actions.some((a) => a.actionType === 'openVisaMenu'));

  const cairo = generateAssistantReply('Qohiraga chaqiruv qogʻozi', 'uz');
  assert.ok(cairo.text.includes('Shamsiddin'));
  assert.ok(cairo.actions.some((a) => a.actionType === 'openEgyptMenu'));

  const bali = generateAssistantReply('Indoneziya · Bali tur paketi', 'uz');
  assert.ok(bali.text.includes('Abdurahmon'));
  assert.ok(bali.actions.some((a) => a.actionType === 'openTourPackages'));

  const paris = generateAssistantReply('Parijga bormoqchiman', 'uz');
  assert.ok(paris.text.includes('Abdurahmon'));
  assert.ok(paris.actions.some((a) => a.actionType === 'prefillForm'));

  const vietnamDual = generateAssistantReply('Vetnam', 'uz');
  assert.ok(vietnamDual.text.includes('Abdurahmon'));
  assert.ok(vietnamDual.text.includes('Umar'));
  assert.ok(vietnamDual.actions.some((a) => a.actionType === 'openTourPackages'));
  assert.ok(vietnamDual.actions.some((a) => a.actionType === 'openVisaMenu'));

  const pricing = generateAssistantReply('Narxi qancha?', 'uz');
  assert.ok(pricing.actions.some((a) => a.actionType === 'prefillForm'));

  const flight = generateAssistantReply('Andijondan uchadimi?', 'uz');
  assert.ok(flight.actions.some((a) => a.href?.includes('Aviakassa_GrandTuran')));
});
