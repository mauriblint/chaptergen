<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import MarketingLayout from '../layouts/MarketingLayout.vue'
import { SITE_URL } from '../content/home'
import type { FAQItem } from '../content/home'
import { faqSchema, hreflangLinks, organizationSchema } from '../utils/schema'
import { localizedPath, pathPair, type Locale } from '../i18n/routing'
import { checkChapters, formatLength, parseTime, type RuleKey } from '../utils/chapterCheck'

const RULES: RuleKey[] = ['startsAtZero', 'enoughChapters', 'inOrder', 'longEnough', 'formatOk']

const route = useRoute()
const { t, tm, locale } = useI18n()

const description = ref('')
const duration = ref('')

const durationSeconds = computed(() => {
  const value = duration.value.trim()
  return value ? parseTime(value) : null
})
const durationInvalid = computed(() => duration.value.trim() !== '' && durationSeconds.value == null)
const report = computed(() => checkChapters(description.value, durationSeconds.value))
const hasInput = computed(() => description.value.trim() !== '')
const failedCount = computed(() => RULES.filter((r) => !report.value.rules[r]).length)

const notes = computed(() => tm('checker.notes.items') as string[])
const faqs = computed(() => tm('checker.faq') as FAQItem[])

function path(en: string) {
  return localizedPath(en, locale.value as Locale)
}
const startPath = computed(() => `${path('/')}#start`)
const guidePath = computed(() => path('/guides/youtube-chapters-not-showing'))

function loadExample() {
  description.value = t('checker.tool.example')
  duration.value = '12:40'
}

function clear() {
  description.value = ''
  duration.value = ''
}

const pair = computed(() => pathPair(route.path))
const canonical = computed(() => `${SITE_URL}${route.path}`)

useHead(
  computed(() => ({
    title: t('checker.meta.title'),
    htmlAttrs: { lang: locale.value },
    meta: [
      { name: 'description', content: t('checker.meta.description') },
      { property: 'og:title', content: t('checker.title') },
      { property: 'og:description', content: t('checker.meta.description') },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: canonical.value },
      { property: 'og:image', content: `${SITE_URL}/og-image.png` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [
      { rel: 'canonical', href: canonical.value },
      ...(pair.value ? hreflangLinks(pair.value.en, pair.value.es, SITE_URL) : []),
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: t('checker.title'),
          url: canonical.value,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Web',
          inLanguage: locale.value,
          description: t('checker.meta.description'),
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          publisher: organizationSchema(),
        }),
      },
      { type: 'application/ld+json', innerHTML: JSON.stringify(faqSchema(faqs.value)) },
    ],
  }))
)
</script>

<template>
  <MarketingLayout>
    <div class="checker">
      <header class="head">
        <span class="eyebrow">{{ t('checker.eyebrow') }}</span>
        <h1 class="display-title title">{{ t('checker.title') }}</h1>
        <p class="lead">{{ t('checker.intro') }}</p>
      </header>

      <section class="tool" :aria-label="t('checker.title')">
        <label class="label" for="checker-description">{{ t('checker.tool.descriptionLabel') }}</label>
        <textarea
          id="checker-description"
          v-model="description"
          class="textarea"
          rows="10"
          spellcheck="false"
          :placeholder="t('checker.tool.placeholder')"
        />
        <div class="tool-row">
          <div class="duration">
            <label class="label" for="checker-duration">{{ t('checker.tool.durationLabel') }}</label>
            <input
              id="checker-duration"
              v-model="duration"
              class="input"
              inputmode="numeric"
              placeholder="12:40"
              :aria-invalid="durationInvalid"
            />
            <span class="hint" :class="{ error: durationInvalid }">
              {{ durationInvalid ? t('checker.tool.durationInvalid') : t('checker.tool.durationHint') }}
            </span>
          </div>
          <div class="tool-actions">
            <button type="button" class="btn btn-ghost" @click="loadExample">{{ t('checker.tool.exampleButton') }}</button>
            <button v-if="hasInput" type="button" class="btn btn-ghost" @click="clear">{{ t('checker.tool.clear') }}</button>
          </div>
        </div>

        <div v-if="hasInput" class="results" aria-live="polite">
          <p v-if="!report.chapters.length" class="status bad">{{ t('checker.result.none') }}</p>
          <template v-else>
            <p class="status" :class="report.ok ? 'good' : 'bad'">
              {{ report.ok ? t('checker.result.ok') : t('checker.result.problems', { count: failedCount }, failedCount) }}
            </p>

            <ul class="rules">
              <li v-for="rule in RULES" :key="rule" class="rule" :class="report.rules[rule] ? 'pass' : 'fail'">
                <span class="rule-icon" aria-hidden="true">{{ report.rules[rule] ? '✓' : '✕' }}</span>
                <span>
                  <strong>{{ t(`checker.rules.${rule}.label`) }}</strong>
                  <span v-if="!report.rules[rule]" class="rule-fix">{{ t(`checker.rules.${rule}.fix`) }}</span>
                </span>
              </li>
            </ul>

            <div class="table-wrap">
              <table class="table">
                <thead>
                  <tr>
                    <th>{{ t('checker.result.time') }}</th>
                    <th>{{ t('checker.result.chapterTitle') }}</th>
                    <th>{{ t('checker.result.length') }}</th>
                    <th>{{ t('checker.result.issue') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="chapter in report.chapters" :key="chapter.line" :class="{ flagged: chapter.issues.length }">
                    <td class="mono">{{ chapter.time ?? chapter.raw.split(/\s/)[0] }}</td>
                    <td>{{ chapter.title || '—' }}</td>
                    <td class="mono">{{ formatLength(chapter.length) }}</td>
                    <td class="issue">
                      <span v-if="!chapter.issues.length" class="ok-text">{{ t('checker.result.fine') }}</span>
                      <span v-for="issue in chapter.issues" :key="issue" class="issue-text">{{ t(`checker.issues.${issue}`) }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p v-if="report.ok" class="after-ok">
              {{ t('checker.result.stillMissing') }}
              <RouterLink :to="guidePath" class="inline-link">{{ t('checker.result.stillMissingLink') }}</RouterLink>
            </p>
          </template>
        </div>
      </section>

      <aside class="cta">
        <div>
          <h2 class="cta-title">{{ t('checker.cta.title') }}</h2>
          <p class="cta-body">
            {{ t('checker.cta.bodyBefore') }}
            <RouterLink :to="path('/')" class="cta-link">{{ t('checker.cta.linkText') }}</RouterLink>
            {{ t('checker.cta.bodyAfter') }}
          </p>
        </div>
        <RouterLink :to="startPath" class="btn btn-light btn-lg">{{ t('checker.cta.button') }}</RouterLink>
      </aside>

      <section class="section">
        <h2 class="h2">{{ t('checker.rulesSection.heading') }}</h2>
        <p>{{ t('checker.rulesSection.intro') }}</p>
        <ul class="bullets">
          <li v-for="rule in RULES" :key="rule">
            <strong>{{ t(`checker.rules.${rule}.label`) }}.</strong> {{ t(`checker.rules.${rule}.explain`) }}
          </li>
        </ul>
      </section>

      <section class="section">
        <h2 class="h2">{{ t('checker.notes.heading') }}</h2>
        <p>{{ t('checker.notes.intro') }}</p>
        <ul class="bullets">
          <li v-for="(note, i) in notes" :key="i">{{ note }}</li>
        </ul>
        <p>
          <RouterLink :to="guidePath" class="inline-link">{{ t('checker.notes.guideLink') }} →</RouterLink>
        </p>
      </section>

      <section class="faq">
        <h2 class="h2">{{ t('guides.faqTitle') }}</h2>
        <div class="faq-list">
          <details v-for="faq in faqs" :key="faq.question" class="faq-item">
            <summary>
              <span>{{ faq.question }}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </summary>
            <p>{{ faq.answer }}</p>
          </details>
        </div>
      </section>
    </div>
  </MarketingLayout>
</template>

<style scoped>
.checker {
  max-width: 860px;
  margin: 0 auto;
  padding: 5rem 1.5rem 6rem;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.head {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.title {
  font-size: clamp(2.1rem, 5vw, 3.25rem);
}

.lead {
  font-size: 1.15rem;
  line-height: 1.65;
  color: var(--text-muted);
}

.tool {
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: 20px;
  background: var(--surface);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.label {
  font-weight: 600;
  font-size: 0.95rem;
}

.textarea,
.input {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg);
  font-family: var(--font-mono);
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--text);
}

.textarea {
  padding: 0.9rem 1rem;
  resize: vertical;
  min-height: 200px;
}

.input {
  padding: 0.55rem 0.8rem;
  max-width: 140px;
}

.textarea:focus,
.input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
  background: var(--surface);
}

.input[aria-invalid='true'] {
  border-color: #c2410c;
}

.tool-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  flex-wrap: wrap;
}

.duration {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.hint {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.hint.error {
  color: #c2410c;
}

.tool-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.results {
  margin-top: 0.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-soft);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.status {
  padding: 0.9rem 1.1rem;
  border-radius: 12px;
  font-weight: 700;
}

.status.good {
  background: #e8f7ee;
  color: #166534;
}

.status.bad {
  background: #fdf0e8;
  color: #9a3412;
}

.rules {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.rule {
  display: flex;
  gap: 0.65rem;
  align-items: baseline;
  line-height: 1.5;
}

.rule-icon {
  flex-shrink: 0;
  width: 1.4rem;
  height: 1.4rem;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 800;
}

.rule.pass .rule-icon {
  background: #e8f7ee;
  color: #166534;
}

.rule.fail .rule-icon {
  background: #fdf0e8;
  color: #9a3412;
}

.rule-fix {
  display: block;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 12px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

.table th,
.table td {
  padding: 0.6rem 0.8rem;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--border-soft);
}

.table th {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
  background: var(--bg);
  white-space: nowrap;
}

.table tr:last-child td {
  border-bottom: 0;
}

.table tr.flagged {
  background: #fffaf6;
}

.table .mono {
  font-family: var(--font-mono);
  white-space: nowrap;
}

.issue {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.ok-text {
  color: #166534;
}

.issue-text {
  color: #9a3412;
}

.after-ok {
  color: var(--text-muted);
}

.inline-link {
  color: var(--accent);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.cta {
  padding: 2rem;
  border-radius: 20px;
  background: var(--ink);
  color: var(--on-ink);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.cta-title {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.cta-body {
  margin-top: 0.35rem;
  max-width: 460px;
  color: var(--on-ink-muted);
}

.cta-link {
  color: var(--accent-on-ink);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.h2 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.section p,
.bullets li {
  font-size: 1.05rem;
  line-height: 1.7;
  color: #33363c;
}

.bullets {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding-left: 1.4rem;
  list-style: disc;
}

.bullets li::marker {
  color: var(--accent);
}

.faq {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.faq-list {
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
}

.faq-item + .faq-item {
  border-top: 1px solid var(--border-soft);
}

.faq-item summary {
  list-style: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  font-weight: 600;
  cursor: pointer;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item summary:hover {
  background: var(--bg);
}

.faq-item summary svg {
  flex-shrink: 0;
  color: var(--text-muted);
  transition: transform 0.15s;
}

.faq-item[open] summary svg {
  transform: rotate(180deg);
}

.faq-item p {
  padding: 0 20px 18px;
  line-height: 1.65;
  color: var(--text-muted);
}

@media (max-width: 640px) {
  .checker {
    padding: 3rem 1rem 4rem;
  }

  .tool,
  .cta {
    padding: 1.25rem;
  }

  .cta .btn {
    width: 100%;
  }
}
</style>
