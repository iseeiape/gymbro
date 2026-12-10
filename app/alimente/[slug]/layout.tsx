import type { Metadata } from 'next'
import { alimentPages } from '../data'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = alimentPages.find(p => p.slug === slug)
  if (!page) return { title: 'Alimente | GymBro.ro' }
  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: `https://gymbro.ro/alimente/${page.slug}` },
    openGraph: {
      images: ["/og-default.png"],
      title: page.title,
      description: page.metaDescription,
      url: `https://gymbro.ro/alimente/${page.slug}`,
    },
  }
}

export async function generateStaticParams() {
  return alimentPages.map(p => ({ slug: p.slug }))
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
