// Оставляет правила телефонных номеров только для стран из формы заявки: 80 КБ превращаются в 5.
// Запускать вручную после смены списка стран или обновления libphonenumber-js: pnpm phone-metadata
import { writeFile } from 'node:fs/promises';
import metadata from 'libphonenumber-js/min/metadata';

// Тот же список, что COUNTRIES в InquiryModal.tsx
const COUNTRIES = ['TJ', 'RU', 'KZ', 'UZ', 'KG', 'TM', 'AZ', 'AM', 'BY', 'MD'];

const callingCodes = Object.entries(metadata.country_calling_codes)
    .map(([code, countries]) => [code, countries.filter(country => COUNTRIES.includes(country))])
    .filter(([, countries]) => countries.length > 0);

const trimmed = {
    version: metadata.version,
    country_calling_codes: Object.fromEntries(callingCodes),
    countries: Object.fromEntries(COUNTRIES.map(country => [country, metadata.countries[country]])),
    nonGeographic: {},
};

await writeFile(
    new URL('../src/components/modals/phoneMetadata.json', import.meta.url),
    `${JSON.stringify(trimmed)}\n`
);
