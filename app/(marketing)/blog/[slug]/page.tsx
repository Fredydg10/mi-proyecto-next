import { Suspense } from 'react'
import { cacheLife } from 'next/cache'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import BlogLoading from '../BlogLoading'

type BlogPost = {
  titulo: string
  contenido: string
}

const posts: Record<string, BlogPost> = {
  'hola-mundo': {
    titulo: 'Hola Mundo',
    contenido: 'Primer post',
  },
  'next-js-es-genial': {
    titulo: 'Next.js es genial',
    contenido: 'Segundo post',
  },
  'react-hooks': {
    titulo: 'React Hooks',
    contenido: 'Tercer post',
  },
}

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  if (!Object.prototype.hasOwnProperty.call(posts, slug)) {
    notFound()
  }

  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const description = post.contenido.slice(0, 160)

  return {
    title: `${post.titulo} | Mi Blog`,
    description,
    openGraph: {
      title: post.titulo,
      description,
      type: 'article',
    },
  }
}

export default function Post({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <Suspense fallback={<BlogLoading />}>
      <PostContent params={params} />
    </Suspense>
  )
}

async function PostContent({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  if (!Object.prototype.hasOwnProperty.call(posts, slug)) {
    notFound()
  }

  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  return (
    <main style={{ padding: '40px' }}>
      <h1>{post.titulo}</h1>
      <p>Esta ruta se creó solo con una carpeta entre corchetes. 🤯</p>
      <p>{post.contenido}</p>
      <p>Estás viendo el post: &quot;{slug}&quot;</p>
    </main>
  )
}

async function getPost(slug: string): Promise<BlogPost | undefined> {
  'use cache'
  cacheLife('max')
  await new Promise((resolve) => setTimeout(resolve, 2000)) // 2 segundos
  return posts[slug]
}