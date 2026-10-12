<template>
  <el-card class="locale-preferences" shadow="never">
    <template #header>
      <div class="locale-preferences__header">
        <span class="locale-preferences__title">{{ t('preferences.title') }}</span>
        <span class="locale-preferences__desc">{{ t('preferences.desc') }}</span>
      </div>
    </template>

    <el-form label-position="top" class="locale-preferences__form">
      <el-form-item :label="t('preferences.language')">
        <el-select v-model="locale" @change="onLocaleChange" style="width: 100%">
          <el-option
            v-for="item in localeStore.availableLocales"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item :label="t('preferences.timezone')">
        <el-select
          v-model="timezone"
          filterable
          allow-create
          default-first-option
          style="width: 100%"
          @change="onTimezoneChange"
        >
          <el-option v-for="tz in timezones" :key="tz" :label="tz" :value="tz" />
        </el-select>
        <div class="locale-preferences__tip">{{ t('preferences.timezoneTip') }}</div>
      </el-form-item>

      <el-form-item :label="t('preferences.defaultCurrency')">
        <el-select v-model="defaultCurrency" style="width: 100%" @change="onCurrencyChange">
          <el-option
            v-for="c in currencies"
            :key="c.code"
            :label="`${c.code} · ${c.name} (${c.symbol})`"
            :value="c.code"
          />
        </el-select>
        <div class="locale-preferences__tip">{{ t('preferences.currencyTip') }}</div>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { useLocaleStore } from '@/stores/locale'
import { COMMON_TIMEZONES, FALLBACK_CURRENCIES } from '@/utils/format'

const { t } = useI18n()
const localeStore = useLocaleStore()

const locale = computed({
  get: () => localeStore.locale,
  set: () => {}
})
const timezone = ref(localeStore.timezone)
const defaultCurrency = ref(localeStore.defaultCurrency)

const timezones = ref(COMMON_TIMEZONES)
const currencies = ref(FALLBACK_CURRENCIES)

function onLocaleChange(value) {
  localeStore.setLocale(value)
  ElMessage.success(t('preferences.saved'))
}

function onTimezoneChange(value) {
  localeStore.setTimezone(value)
  ElMessage.success(t('preferences.saved'))
}

function onCurrencyChange(value) {
  localeStore.setDefaultCurrency(value)
  ElMessage.success(t('preferences.saved'))
}

onMounted(async () => {
  const list = await localeStore.loadCurrencies()
  if (list && list.length) {
    currencies.value = list
  }
  timezone.value = localeStore.timezone
  defaultCurrency.value = localeStore.defaultCurrency
})
</script>

<style scoped>
.locale-preferences__header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.locale-preferences__title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
}

.locale-preferences__desc {
  font-size: 12px;
  color: #94a3b8;
}

.locale-preferences__form {
  max-width: 420px;
}

.locale-preferences__tip {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.5;
  margin-top: 4px;
}
</style>
