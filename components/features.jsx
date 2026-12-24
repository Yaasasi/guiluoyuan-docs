'use client'

import { useParams } from 'next/navigation'
import styles from './features.module.css'

const featureTranslations = {
  en: {
    rulse: 'Agreement Rules ✨',
    'tutorials-guides': 'Tutorials & Guides ⚡',
    announcement: 'Announcement 🪁',
    'publicity-list': 'publicity of the list 📣'
  },
  zh: {
    rulse: '社区协议规则 ✨',
    'tutorials-guides': '帮助教程指南 ⚡',
    announcement: '社区公告通知 🪁',
    'publicity-list': '名单信息公示 📣'
  },
  'zh-HK': {
    rulse: '社區協議規則 ✨',
    'tutorials-guides': '幫助教程指南 ⚡',
    announcement: '社區公告通知 🪁',
    'publicity-list': '名單信息公示 📣'
  }
}

export default function Features({ locale: propLocale }) {
  const params = useParams()
  const locale = propLocale || params?.lang || 'zh'
  const dict = featureTranslations[locale] ?? featureTranslations.zh

  return (
    <div className={styles.features}>
      {['rulse', 'tutorials-guides', 'announcement', 'publicity-list'].map(
        feature => (
          <div key={feature} className={styles.feature}>
            {dict[feature] ?? featureTranslations.zh[feature]}
          </div>
        )
      )}
    </div>
  )
}
