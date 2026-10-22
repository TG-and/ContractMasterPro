import { aV as useI18n, c as computed } from "./vue-vendor-BdjcYOWI.js";
import { a as useLocaleStore, h as formatNumber, f as formatCurrency, i as formatDateTime } from "./index-Bypkg7xv.js";
function useFormat() {
  const { locale } = useI18n();
  const localeStore = useLocaleStore();
  const fDateTime = (value, options = {}) => formatDateTime(value, { locale: locale.value, timezone: localeStore.timezone, ...options });
  const fDate = (value) => fDateTime(value, { type: "date" });
  const fCurrency = (amount, currency) => formatCurrency(amount, currency || localeStore.defaultCurrency, locale.value);
  const fNumber = (value, options = {}) => formatNumber(value, locale.value, options);
  return {
    formatDateTime: fDateTime,
    formatDate: fDate,
    formatCurrency: fCurrency,
    formatNumber: fNumber,
    locale,
    timezone: computed(() => localeStore.timezone),
    defaultCurrency: computed(() => localeStore.defaultCurrency)
  };
}
export {
  useFormat as u
};
