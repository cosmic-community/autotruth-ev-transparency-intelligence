# AutoTruth — EV Transparency Intelligence

![App Preview](https://imgix.cosmicjs.com/66fdbb20-1f08-11f1-8ab9-19924ea04f21-autopilot-photo-1677442136019-21780ecad995-1773425637317.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

AutoTruth is an AI-powered transparency platform that evaluates the sustainability disclosures of Electric Vehicle (EV) companies. It generates a **Lifecycle Transparency Score (LTS)** — a comprehensive metric that measures how openly and accurately EV manufacturers report their environmental impact across the entire vehicle lifecycle.

Built with [Next.js 16](https://nextjs.org) and powered by [Cosmic](https://www.cosmicjs.com/docs), this platform transforms opaque sustainability disclosures into transparent, data-driven insights.

## Features

- 📊 **Lifecycle Transparency Score (LTS)** — Animated radial gauges and category breakdowns for Manufacturing, Battery Lifecycle, Carbon Offset, and Energy Efficiency
- ⚡ **EV Company Profiles** — Detailed sustainability disclosure analysis with multi-dimensional scoring
- 🚗 **Model-Level Analysis** — Individual EV model pages with sustainability highlights, range, and battery specs
- 📰 **AI-Powered Insights** — Research articles covering sustainability trends and industry analysis
- 🔍 **Side-by-Side Comparison** — Compare transparency scores across multiple EV manufacturers
- 📱 **Fully Responsive** — Beautiful experience across all screen sizes with modern animations
- 🌙 **Dark Premium Design** — Glassmorphism cards with electric green accent colors

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69b453606e44e201dda3119e&clone_repository=69b455376e44e201dda311f1)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: ---  
> **AutoTruth: AI-Powered Transparency for Electric Vehicle Sustainability**
>
> **Overview**  
> AutoTruth is an AI-driven transparency platform that evaluates the sustainability disclosures of Electric Vehicle (EV) companies. It generates a **Lifecycle Transparency Score (LTS)** — a comprehensive metric that measures how openly and accurately EV manufacturers report their environmental impact across the entire vehicle lifecycle.
>
> **Problem**  
> While many EV companies promote sustainability, their reports often lack clarity, consistency, and accessibility. Consumers, investors, and regulators struggle to interpret these disclosures due to non-standardized reporting formats and vague sustainability claims.
>
> **Solution**  
> AutoTruth bridges this gap by using advanced data analysis and natural language processing (NLP) to interpret sustainability reports and transform them into measurable, comparable insights. The platform converts complex environmental data into a clear, standardized transparency score.
>
> **Key Features**  
> - **Lifecycle Transparency Score (LTS):** Quantifies how transparent a company is about its environmental practices, including manufacturing, energy efficiency, battery lifecycle, and carbon offset initiatives.  
> - **Company & Model-Level Analysis:** Enables users to assess sustainability transparency both at the corporate level and for individual EV models.  
> - **PDF Report Analysis:** Allows users to upload sustainability reports for automated extraction and analysis of EV-related environmental data.  
> - **NLP-Powered Insights:** Detects sustainability claims, identifies carbon offset statements, and extracts lifecycle indicators from textual disclosures.  
> - **Interactive Dashboard:** Visualizes transparency metrics and enables side-by-side comparison of EV companies and models.  
> - **Cloud-Based Access:** Provides real-time analysis through a web interface, ensuring scalability and accessibility.
>
> **Technical Architecture**  
> - **Backend:** Python and Flask for data processing and API services.  
> - **Frontend:** HTML, CSS, and JavaScript for dynamic, interactive visualizations.  
> - **Data Integration:** Incorporates EV energy efficiency datasets and sustainability indicators for comprehensive analysis.  
> - **Deployment:** Hosted on a cloud platform for seamless, real-time user access.
>
> **Impact**  
> By transforming opaque sustainability disclosures into transparent, data-driven insights, AutoTruth empowers stakeholders to make informed decisions. The platform promotes **accountability, trust, and environmental responsibility** within the EV industry, driving a more transparent and sustainable future.  
> ---"

### Code Generation Prompt

> "Build a Next.js application for a website called 'AutoTruth — EV Transparency Intelligence'. The content is managed in Cosmic CMS with the following object types: ev-companies, ev-models, insights. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **Language:** TypeScript (strict mode)
- **CMS:** [Cosmic](https://www.cosmicjs.com/docs)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com)
- **Font:** Inter via Google Fonts
- **Deployment:** Vercel, Netlify, or any Node.js hosting platform

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with the AutoTruth content model

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd autotruth

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic bucket credentials

# Start development server
bun dev
```

### Environment Variables

Set the following in your `.env.local`:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching EV Companies

```typescript
import { cosmic } from '@/lib/cosmic';

const { objects: companies } = await cosmic.objects
  .find({ type: 'ev-companies' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1);
```

### Fetching a Single EV Model

```typescript
const { object: model } = await cosmic.objects
  .findOne({ type: 'ev-models', slug: 'model-slug' })
  .props(['id', 'title', 'slug', 'metadata', 'content'])
  .depth(1);
```

## Cosmic CMS Integration

This project uses three content types from [Cosmic](https://www.cosmicjs.com/docs):

| Object Type | Description |
|---|---|
| `ev-companies` | EV manufacturer profiles with LTS scores and category breakdowns |
| `ev-models` | Individual vehicle models with sustainability metrics |
| `insights` | Research articles and analysis content |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables in Netlify settings
5. Deploy

<!-- README_END -->