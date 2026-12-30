import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs'
import { Bleed, Callout } from 'nextra/components'
import { AfdianSponsors } from './components/AfdianSponsors'
import { Gallery } from './components/Gallery'

const docsComponents = getDocsMDXComponents()

export function useMDXComponents(components) {
  return {
    ...docsComponents,
    Bleed,
    Callout,
    AfdianSponsors,
    Gallery,
    ...components
  }
}
