import { site } from '~/data/site'

export interface SectionTab {
  id: string
  label: string
}

// One tab per section, in site.nav order. `Home` stays a scroll-to-top link.
export const sectionTabs: SectionTab[] = site.nav
  .filter((item) => item.href !== '#home')
  .map((item) => ({ id: item.href.slice(1), label: item.label }))

export function useActiveTab() {
  const active = useState<string>('active-tab', () => sectionTabs[0]!.id)

  function selectTab(id: string, options: { scroll?: boolean } = {}) {
    if (!sectionTabs.some((tab) => tab.id === id)) return

    active.value = id

    if (!import.meta.client) return

    window.history.replaceState(null, '', `#${id}`)

    if (options.scroll) {
      const bar = document.getElementById('section-tabs')
      if (bar) {
        // Stop right below the fixed header so the tab row stays visible.
        window.scrollTo({
          top: bar.getBoundingClientRect().top + window.scrollY - 76,
          behavior: 'smooth',
        })
      }
    }
  }

  // Honour a deep link such as /#gallery on first load.
  function syncFromHash() {
    if (!import.meta.client) return
    const hash = window.location.hash.slice(1)
    if (hash && sectionTabs.some((tab) => tab.id === hash)) active.value = hash
  }

  return { active, selectTab, syncFromHash }
}
