// Niche-aware outreach message engine.
// Everything is computed in the browser — no server or API key required.

const STORAGE_KEY = 'arrise_message_settings'

export const NICHE_GROUPS = {
  'Food & Beverage': ['restaurant', 'cafe', 'café', 'coffee', 'bakery', 'juice', 'food', 'pizza', 'chicken', 'bar', 'catering', 'sweet', 'ice cream', 'fast food', 'biryani', 'tea shop'],
  'Beauty & Salon': ['salon', 'spa', 'beauty', 'hair', 'makeup', 'parlour', 'nails', 'skin', 'cosmetic'],
  'Health & Wellness': ['clinic', 'hospital', 'dental', 'doctor', 'pharmacy', 'medical', 'gym', 'fitness', 'yoga', 'wellness', 'physio'],
  'Real Estate & Construction': ['real estate', 'construction', 'builder', 'property', 'interior', 'architect', 'contractor', 'infrastructure', 'realty'],
  'Retail & E-commerce': ['shop', 'store', 'boutique', 'retail', 'fashion', 'jewel', 'electronics', 'supermarket', 'mart', 'garment', 'kids wear'],
  'Education': ['school', 'college', 'institute', 'academy', 'coaching', 'tuition', 'education', 'training', 'learning'],
  'Automotive': ['car', 'auto', 'bike', 'garage', 'service center', 'automobile', 'tyre', 'showroom', 'motor'],
  'Professional Services': ['law', 'legal', 'account', 'chartered', 'consult', 'finance', 'insurance', 'tax', 'advisory', 'audit'],
  'Technology': ['software', 'information technology', 'tech', 'app ', 'digital', 'web', 'startup', 'saas', 'it services'],
  'Travel & Hospitality': ['hotel', 'travel', 'resort', 'tour', 'hospitality', 'homestay', 'taxi', 'cab'],
  'Other': [],
}

const NICHE_PROFILES = {
  'Food & Beverage': {
    pitch: 'we help cafes, restaurants and food brands turn great food into a strong online presence with scroll-stopping reels, appetising visuals and local marketing that fills more tables.',
    services: ['Food photography & reels', 'Menu and poster design', 'Social media management', 'Local Meta ads', 'Google Business optimisation'],
  },
  'Beauty & Salon': {
    pitch: 'we help salons, spas and beauty brands attract more walk-ins with stunning before-and-after content, booking-focused ads and a premium online presence.',
    services: ['Before/after reels', 'Instagram management', 'Booking-focused Meta ads', 'Brand and offer creatives', 'Google Business optimisation'],
  },
  'Health & Wellness': {
    pitch: 'we help clinics, gyms and wellness brands build trust online and turn local searches into appointments with clear content, credible branding and targeted ads.',
    services: ['Trust-building content', 'Google Business optimisation', 'Local lead ads', 'Website and booking setup', 'Social media management'],
  },
  'Real Estate & Construction': {
    pitch: 'we help builders, agents and interior brands showcase projects beautifully and generate qualified enquiries through high-impact visuals and targeted campaigns.',
    services: ['Project walkthrough reels', 'Property listing creatives', 'Lead-generation ads', 'Branding and website', 'Social media management'],
  },
  'Retail & E-commerce': {
    pitch: 'we help retail and D2C brands grow sales with product content that converts, catalogue shoots and performance marketing that drives real revenue.',
    services: ['Product photography', 'Catalogue and ad creatives', 'Social media management', 'E-commerce ads', 'Brand identity'],
  },
  'Education': {
    pitch: 'we help schools, academies and coaching centres fill more seats with trust-building content, admission campaigns and a strong online reputation.',
    services: ['Admission campaign creatives', 'Social media management', 'Google and Meta lead ads', 'Website and enquiry setup', 'Testimonial videos'],
  },
  'Automotive': {
    pitch: 'we help showrooms, garages and auto brands drive more enquiries with high-energy vehicle content, service offers and local performance ads.',
    services: ['Vehicle showcase reels', 'Offer and service creatives', 'Local lead ads', 'Google Business optimisation', 'Social media management'],
  },
  'Professional Services': {
    pitch: 'we help professional firms build authority and win more clients with credible branding, useful content and search-focused lead generation.',
    services: ['Authority content', 'SEO and website', 'LinkedIn and social presence', 'Lead-generation ads', 'Brand identity'],
  },
  'Technology': {
    pitch: 'we help tech brands and startups explain their product clearly, build credibility and generate quality leads with sharp content and performance marketing.',
    services: ['Product explainer videos', 'Brand and UI design', 'Content and social', 'Performance ads', 'Website development'],
  },
  'Travel & Hospitality': {
    pitch: 'we help hotels, resorts and travel brands turn wanderlust into bookings with immersive visuals, seasonal campaigns and direct-booking ads.',
    services: ['Destination reels', 'Seasonal campaign creatives', 'Direct-booking ads', 'Social media management', 'Google Business optimisation'],
  },
  'Other': {
    pitch: 'we help businesses like yours build a strong online presence and reach more customers through content, branding and performance-driven marketing.',
    services: ['Social media management', 'Reel and video creation', 'Design and branding', 'Website development', 'Performance ads'],
  },
}

const DEFAULT_AGENCY_TEMPLATE = `Hi {contactName}! 👋

Greetings from {agencyName}.

We're a creative digital marketing agency that helps restaurants, cafés, and businesses build a strong online presence through high-quality content, branding, and performance-driven marketing. Our goal is to help brands attract more customers, increase visibility, and grow consistently across digital platforms.

🚀 Our Services

• 📱 Social Media Management
• 🎥 Professional Reel Creation
• 🎨 Poster & Carousel Design
• 🌐 Website Development
• 📋 Premium Menu Design
• 🏷️ Branding & Visual Identity
• 📢 Promotional Campaigns & Event Marketing
• 📸 Product Photography & Videography

📦 Monthly Digital Marketing Packages

💡 Starter Plan – ₹3,900
• 6 Reels
• 4 Posters
• 2 Carousels
• 3 Posts per Week

💡 Growth Plan – ₹5,800
• 8 Reels
• 8 Posters
• 4 Carousels
• 5 Posts per Week

💡 Elite Plan – ₹9,800
• 16 Reels
• 8 Posters
• 4 Carousels
• Daily Posting

We also offer customized packages by combining Digital Marketing, Website Development, and Menu Design to provide your business with a complete online branding solution.

Please take your time to review our work. We'd be happy to discuss your requirements and recommend the best strategy to help grow your business.

Thank you for your time, and we look forward to working with you!

{agencyName}

{signature}`

export const DEFAULT_MESSAGE_SETTINGS = {
  smartMode: true,
  agencyName: 'Arrise Digital Marketing Agency',
  signature: 'You focus on your business.\nWe handle the growth.',
  agencyWebsite: 'https://arrisedigital.vercel.app/',
  portfolioUrl: 'https://connectwithannamalai.vercel.app/',
  driveUrl: 'https://drive.google.com/drive/folders/1UXeMZt3F0YkpEaOqrdAnl8xcWxlp1ggI?usp=drive_link',
  defaultTemplate: DEFAULT_AGENCY_TEMPLATE,
  nicheTemplates: Object.keys(NICHE_GROUPS).reduce((acc, group) => {
    acc[group] = ''
    return acc
  }, {}),
}

export function getMessageSettings() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (!stored || typeof stored !== 'object') return { ...DEFAULT_MESSAGE_SETTINGS, nicheTemplates: { ...DEFAULT_MESSAGE_SETTINGS.nicheTemplates } }
    return {
      ...DEFAULT_MESSAGE_SETTINGS,
      ...stored,
      nicheTemplates: { ...DEFAULT_MESSAGE_SETTINGS.nicheTemplates, ...(stored.nicheTemplates || {}) },
    }
  } catch {
    return { ...DEFAULT_MESSAGE_SETTINGS, nicheTemplates: { ...DEFAULT_MESSAGE_SETTINGS.nicheTemplates } }
  }
}

export function saveMessageSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
}

export function detectNiche(category, industry, name) {
  const text = `${category || ''} ${industry || ''} ${name || ''}`.toLowerCase()
  for (const [group, keywords] of Object.entries(NICHE_GROUPS)) {
    if (group === 'Other') continue
    if (keywords.some(keyword => text.includes(keyword))) {
      return { group, label: category || industry || group }
    }
  }
  return { group: 'Other', label: category || industry || 'Business' }
}

export const TEMPLATE_TOKENS = [
  ['{contactName}', 'Contact or business name'],
  ['{businessName}', 'Business / company name'],
  ['{category}', 'Business category'],
  ['{niche}', 'Detected niche'],
  ['{city}', 'City / location'],
  ['{rating}', 'Google rating'],
  ['{reviews}', 'Review count'],
  ['{website}', 'Website if available'],
  ['{service}', 'Service already assigned'],
  ['{agencyName}', 'Your agency name'],
  ['{agencyWebsite}', 'Your agency website'],
  ['{portfolioUrl}', 'Your portfolio link'],
  ['{driveUrl}', 'Your editing / drive link'],
  ['{signature}', 'Your signature'],
]

function buildLinksBlock(settings) {
  const links = []
  if (settings.agencyWebsite) links.push(`Website: ${settings.agencyWebsite}`)
  if (settings.portfolioUrl) links.push(`Portfolio: ${settings.portfolioUrl}`)
  if (settings.driveUrl) links.push(`Editing work: ${settings.driveUrl}`)
  if (!links.length) return ''
  return ['You can see our work here:', ...links.map(link => `• ${link}`)].join('\n')
}

function fillTemplate(template, vars) {
  return String(template || '').replace(/\{(\w+)\}/g, (match, key) => {
    const value = vars[key]
    return value === undefined || value === null || value === '' ? match : String(value)
  }).replace(/\{[a-zA-Z]+\}/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
}

function buildIntro(business, signals) {
  const { rating, reviews, hasWebsite, city } = signals
  const place = city ? ` in ${city}` : ''

  if (rating && reviews) {
    const praise = `I came across ${business}${place} on Google and noticed your ${rating} star rating from ${reviews} reviews — that's seriously impressive.`
    return hasWebsite
      ? `${praise} I had a quick look at your website too, and I think there's real potential to turn that reputation into even more customers online.`
      : `${praise} I noticed you don't have a website linked yet, which is a big opportunity to capture customers who are searching online right now.`
  }

  if (rating) {
    return hasWebsite
      ? `I came across ${business}${place} on Google — your ${rating} star rating shows customers clearly love what you do. I think we can help you reach even more of them online.`
      : `I came across ${business}${place} on Google — your ${rating} star rating shows customers clearly love what you do. A stronger web presence could help even more people find you.`
  }

  if (hasWebsite) {
    return `I came across ${business}${place} online and really liked what you're building.`
  }

  return `I came across ${business}${place} and wanted to reach out.`
}

function buildSmartMessage(lead, nicheGroup, settings) {
  const business = lead.company || lead.name || 'your business'
  const contact = lead.name && lead.name !== business ? lead.name : business
  const profile = NICHE_PROFILES[nicheGroup] || NICHE_PROFILES.Other
  const hasWebsite = Boolean(String(lead.website || '').trim())
  const rating = lead.totalScore !== undefined && lead.totalScore !== '' ? Number(lead.totalScore) : (lead.rating ? Number(lead.rating) : '')
  const reviews = lead.reviewsCount !== undefined && lead.reviewsCount !== '' ? Number(lead.reviewsCount) : ''
  const city = lead.city || ''

  const intro = buildIntro(business, {
    rating: Number.isFinite(rating) ? rating : '',
    reviews: Number.isFinite(reviews) ? reviews : '',
    hasWebsite,
    city,
  })

  const lines = []
  lines.push(`Hi ${contact}!`)
  lines.push('')
  lines.push(intro)
  lines.push('')
  lines.push(`At ${settings.agencyName}, ${profile.pitch}`)
  lines.push('')
  lines.push('A few things we could do for you:')
  profile.services.forEach(service => lines.push(`• ${service}`))

  const linksBlock = buildLinksBlock(settings)
  if (linksBlock) {
    lines.push('')
    lines.push(linksBlock)
  }

  lines.push('')
  lines.push(`Would you be open to a quick 10-minute call this week? I'd be happy to put together a free growth plan for ${business}.`)
  lines.push('')
  if (settings.signature) lines.push(settings.signature)
  lines.push(settings.agencyName)
  return lines.join('\n').trim()
}

export function buildMessage(lead, settings = getMessageSettings(), nicheGroupOverride) {
  const detected = detectNiche(lead?.category, lead?.industry, lead?.company || lead?.name)
  const group = nicheGroupOverride || detected.group
  const label = nicheGroupOverride || detected.label
  const business = lead?.company || lead?.name || 'your business'
  const contact = lead?.name && lead?.name !== business ? lead.name : business

  const vars = {
    contactName: contact,
    businessName: business,
    category: lead?.category || '',
    niche: label,
    city: lead?.city || '',
    rating: lead?.totalScore || lead?.rating || '',
    reviews: lead?.reviewsCount || '',
    website: lead?.website || '',
    service: lead?.service || '',
    agencyName: settings.agencyName || DEFAULT_MESSAGE_SETTINGS.agencyName,
    agencyWebsite: settings.agencyWebsite || '',
    portfolioUrl: settings.portfolioUrl || '',
    driveUrl: settings.driveUrl || '',
    signature: settings.signature || '',
  }

  const customNiche = settings.nicheTemplates?.[group]
  if (customNiche && customNiche.trim()) {
    return fillTemplate(customNiche, vars)
  }

  if (settings.smartMode) {
    return buildSmartMessage(lead, group, settings)
  }

  if (settings.defaultTemplate && settings.defaultTemplate.trim()) {
    return fillTemplate(settings.defaultTemplate, vars)
  }

  return buildSmartMessage(lead, group, settings)
}
