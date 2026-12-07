import { createClient } from '@supabase/supabase-js'
import { unstable_cache } from 'next/cache'
import { R2 } from '@/lib/r2-assets'

export const TENANT_ID =
  process.env.NEXT_PUBLIC_TENANT_ID || process.env.TENANT_ID || 'fbd48e75-7d91-4ea9-94b0-f832c0509a65'

function getDb() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

export type DbCategory = {
  id: string
  slug: string
  name: string
  description: string
  image_url: string
  sort_order: number
}

export type DbProduct = {
  id: string
  slug: string
  model: string
  category: string
  category_slug: 'instruction-manuals' | 'self-adhesive-labels' | string
  name: string
  summary: string
  overview: string
  features: string[]
  specs: Record<string, string>
  image_url: string
  gallery_images: string[]
  is_featured: boolean
  sort_order: number
  rohs: boolean
}

export type DbArticle = {
  id: string
  slug: string
  title: string
  summary: string
  content: string
  featured_image: string | null
  published_at: string | null
}

export type TenantSettings = {
  id: string
  legalName: string
  brandName: string
  domain: string
  logoUrl: string
  faviconUrl: string
  phone: string
  phoneHref: string
  email: string
  address: string
  addressShort: string
  siteTitle: string
  siteDescription: string
  bannerUrls: string[]
}

const DEFAULT_SETTINGS: TenantSettings = {
  id: TENANT_ID,
  legalName: 'Hefei Xinyi Printing Co., Ltd.',
  brandName: 'Xinyi Printing',
  domain: 'xinyicustomlabels.com',
  logoUrl: R2.logo,
  faviconUrl: R2.iconPng,
  phone: '+86 135 0569 4929',
  phoneHref: 'tel:+8613505694929',
  email: 'info@xinyicustomlabels.com',
  address:
    'Units 102 & 103, Building 13, Zhongnan High-Tech Jinxiang Intelligent Manufacturing Industrial Park, Intersection of Fenglehe Avenue and Leiyang Road, Huagang Town, Feixi County, Hefei, Anhui, China',
  addressShort: 'Feixi County, Hefei, Anhui, China',
  siteTitle: 'Xinyi Printing | Custom Instruction Manuals & Self-Adhesive Labels',
  siteDescription:
    'Hefei Xinyi Printing Co., Ltd. is a source factory since 2006 producing custom instruction manuals, leaflets and self-adhesive labels.',
  bannerUrls: [...R2.banners],
}

export const getTenantSettings = unstable_cache(
  async (): Promise<TenantSettings> => {
    const db = getDb()
    if (!db) return DEFAULT_SETTINGS
    const { data } = await db
      .from('tenants')
      .select(
        'id,domain,logo_url,favicon_url,contact_phone,public_contact_email,contact_address_short,contact_address_i18n,site_title_i18n,site_description_i18n,extra_settings',
      )
      .eq('id', TENANT_ID)
      .maybeSingle()
    if (!data) return DEFAULT_SETTINGS
    const extra = (data.extra_settings || {}) as Record<string, unknown>
    const addrI18n = (data.contact_address_i18n || {}) as Record<string, string>
    const titleI18n = (data.site_title_i18n || {}) as Record<string, string>
    const descI18n = (data.site_description_i18n || {}) as Record<string, string>
    const phone = String(data.contact_phone || DEFAULT_SETTINGS.phone)
    const rawEmail = String(data.public_contact_email || '')
    const publicEmail = /@qq\.com$/i.test(rawEmail) ? '' : rawEmail
    const banners = Array.isArray(extra.banner_image_urls) && extra.banner_image_urls.length >= 3
      ? (extra.banner_image_urls as string[])
      : [...R2.banners]
    return {
      id: data.id,
      legalName: String(extra.legal_name_en || DEFAULT_SETTINGS.legalName),
      brandName: String(extra.brand_name || DEFAULT_SETTINGS.brandName),
      domain: String(data.domain || DEFAULT_SETTINGS.domain),
      logoUrl: String(data.logo_url || R2.logo),
      faviconUrl: String(data.favicon_url || R2.iconPng),
      phone,
      phoneHref: `tel:${phone.replace(/[^+\d]/g, '')}`,
      email: publicEmail,
      address: String(addrI18n.en || DEFAULT_SETTINGS.address),
      addressShort: String(data.contact_address_short || DEFAULT_SETTINGS.addressShort),
      siteTitle: String(titleI18n.en || DEFAULT_SETTINGS.siteTitle),
      siteDescription: String(descI18n.en || DEFAULT_SETTINGS.siteDescription),
      bannerUrls: banners,
    }
  },
  ['xinyi-tenant-settings'],
  { revalidate: 60, tags: ['tenant-data'] },
)

export const getCategories = unstable_cache(
  async (): Promise<DbCategory[]> => {
    const db = getDb()
    if (!db) return []
    const { data } = await db
      .from('product_categories')
      .select('id,slug,name,name_en,name_i18n,description,description_en,description_i18n,sort_order,extra_data')
      .eq('tenant_id', TENANT_ID)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    return (data || []).map((row) => {
      const ni = (row.name_i18n || {}) as Record<string, string>
      const di = (row.description_i18n || {}) as Record<string, string>
      const ex = (row.extra_data || {}) as Record<string, string>
      return {
        id: row.id,
        slug: row.slug,
        name: ni.en || row.name_en || row.name,
        description: di.en || row.description_en || row.description || '',
        image_url: ex.image_url || '',
        sort_order: row.sort_order ?? 0,
      }
    })
  },
  ['xinyi-categories'],
  { revalidate: 60, tags: ['tenant-data'] },
)

function mapProduct(row: Record<string, unknown>): DbProduct {
  const ni = (row.name_i18n || {}) as Record<string, string>
  const di = (row.description_i18n || {}) as Record<string, string>
  const oi = (row.overview_i18n || {}) as Record<string, string>
  const fi = (row.features_i18n || {}) as Record<string, string[]>
  const ex = (row.extra_data || {}) as Record<string, unknown>
  const specs = (row.specs && typeof row.specs === 'object' ? row.specs : {}) as Record<string, string>
  const cover = String(row.image_url || '')
  const gallery = Array.isArray(ex.gallery_images) && ex.gallery_images.length
    ? (ex.gallery_images as string[])
    : cover ? [cover] : []
  const rawOverview = String(oi.en || row.overview_en || row.overview || '').replace(/<[^>]+>/g, '').trim()
  return {
    id: String(row.id),
    slug: String(row.slug),
    model: String(row.model || ''),
    category: String(row.category || ''),
    category_slug: String(row.category_slug || 'self-adhesive-labels'),
    name: ni.en || String(row.name_en || row.name || ''),
    summary: di.en || String(row.description_en || row.description || ''),
    overview: rawOverview || di.en || String(row.description_en || row.description || ''),
    features: Array.isArray(fi.en) ? fi.en : Array.isArray(row.features) ? (row.features as string[]) : [],
    specs,
    image_url: cover,
    gallery_images: gallery,
    is_featured: Boolean(ex.is_featured),
    sort_order: Number(row.sort_order ?? 0),
    rohs: Boolean(specs['Coated Paper Construction'] || /RoHS/i.test(JSON.stringify(specs))),
  }
}

export const getProducts = unstable_cache(
  async (): Promise<DbProduct[]> => {
    const db = getDb()
    if (!db) return []
    const { data } = await db
      .from('products')
      .select(
        'id,slug,model,category,category_slug,name,name_en,name_i18n,description,description_en,description_i18n,overview,overview_en,overview_i18n,features,features_i18n,specs,image_url,sort_order,extra_data',
      )
      .eq('tenant_id', TENANT_ID)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    return (data || []).map((row) => mapProduct(row as Record<string, unknown>))
  },
  ['xinyi-products'],
  { revalidate: 60, tags: ['tenant-data'] },
)

export async function getProductBySlug(slug: string): Promise<DbProduct | null> {
  const all = await getProducts()
  return all.find((p) => p.slug === slug) ?? null
}

export const getArticles = unstable_cache(
  async (): Promise<DbArticle[]> => {
    const db = getDb()
    if (!db) return []
    const { data } = await db
      .from('articles')
      .select('id,slug,title,title_i18n,excerpt,excerpt_i18n,content,content_i18n,featured_image,published_at,is_published')
      .eq('tenant_id', TENANT_ID)
      .eq('is_published', true)
      .order('published_at', { ascending: false })
    return (data || []).map((row) => {
      const ti = (row.title_i18n || {}) as Record<string, string>
      const si = (row.excerpt_i18n || {}) as Record<string, string>
      const ci = (row.content_i18n || {}) as Record<string, string>
      return {
        id: row.id,
        slug: row.slug,
        title: ti.en || row.title || '',
        summary: si.en || row.excerpt || '',
        content: ci.en || row.content || '',
        featured_image: row.featured_image || null,
        published_at: row.published_at || null,
      }
    })
  },
  ['xinyi-articles'],
  { revalidate: 60, tags: ['tenant-data'] },
)

export async function getArticleBySlug(slug: string): Promise<DbArticle | null> {
  const all = await getArticles()
  return all.find((a) => a.slug === slug) ?? null
}
