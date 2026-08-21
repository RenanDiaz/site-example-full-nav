import type { SectionId, SectionProps } from '../../content/types';
import ContactForm from './ContactForm.astro';
import ContactInfo from './ContactInfo.astro';
import Credentials from './Credentials.astro';
import Differentiators from './Differentiators.astro';
import FinalCta from './FinalCta.astro';
import GalleryGrid from './GalleryGrid.astro';
import GalleryPreview from './GalleryPreview.astro';
import Hero from './Hero.astro';
import ServicesDetail from './ServicesDetail.astro';
import ServicesSummary from './ServicesSummary.astro';
import Story from './Story.astro';
import Testimonials from './Testimonials.astro';
import TrustBar from './TrustBar.astro';

/**
 * Registro de secciones: `SectionId` a componente.
 *
 * Es la pieza que permite que el manifiesto de `site.ts` sea datos. El renderer
 * de `[...path].astro` recibe una lista de `SectionInstance`, resuelve cada id
 * aqui y renderiza, sin saber que seccion es ni en que modo de sitio esta.
 *
 * `Record<SectionId, ...>` obliga a que el registro este completo: agregar un id
 * a `SectionId` sin crear su componente no compila.
 */
type SectionComponent = (props: SectionProps) => unknown;

export const registry: Record<SectionId, SectionComponent> = {
  hero: Hero,
  trustBar: TrustBar,
  servicesSummary: ServicesSummary,
  servicesDetail: ServicesDetail,
  galleryPreview: GalleryPreview,
  galleryGrid: GalleryGrid,
  testimonials: Testimonials,
  story: Story,
  differentiators: Differentiators,
  credentials: Credentials,
  contactForm: ContactForm,
  contactInfo: ContactInfo,
  finalCta: FinalCta,
};
