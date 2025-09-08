import { MagazineHeader } from "@/components/magazine-header"
import { TrendingArticle } from "@/components/trending-article"
import { EditorPick } from "@/components/editor-pick"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <MagazineHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-6 text-balance">What's Trending</h2>

              {/* Featured Article */}
              <div className="mb-8">
                <TrendingArticle
                  title="Hot Air Ballooning As An Alternative Means Of Travel"
                  excerpt="Elementum nulla turpis cursus. Integer liberos kusto euismod aene pretium faucibus mauris blandit cursus dignissim."
                  category="World"
                  date="April 7, 2023"
                  image="/colorful-hot-air-balloons-floating-in-blue-sky.jpg"
                  large={true}
                />
              </div>

              {/* Trending Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TrendingArticle
                  title="VPN Security & Its Role In The Future Of Data Encryption"
                  excerpt="Elementum nulla turpis cursus. Integer liberos kusto euismod aene pretium faucibus mauris blandit cursus dignissim."
                  category="Security"
                  date="April 7, 2023"
                  image="/cybersecurity-lock-on-smartphone-with-glasses-and-.jpg"
                />

                <TrendingArticle
                  title="The Rise of Sustainable Technology in Modern Cities"
                  excerpt="Exploring how green technology is transforming urban landscapes and creating more sustainable living environments."
                  category="Technology"
                  date="April 6, 2023"
                  image="/modern-sustainable-city-with-green-buildings-and-s.jpg"
                />

                <TrendingArticle
                  title="Digital Nomad Lifestyle: Working From Paradise"
                  excerpt="A comprehensive guide to building a successful remote career while traveling the world."
                  category="Lifestyle"
                  date="April 5, 2023"
                  image="/person-working-on-laptop-at-tropical-beach-locatio.jpg"
                />

                <TrendingArticle
                  title="The Future of Artificial Intelligence in Healthcare"
                  excerpt="How AI is revolutionizing medical diagnosis, treatment, and patient care in the 21st century."
                  category="Health"
                  date="April 4, 2023"
                  image="/ai-medical-technology-with-doctor-and-digital-inte.jpg"
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h3 className="text-2xl font-bold mb-6 text-balance">Editor's Pick</h3>

              <div className="space-y-2">
                <EditorPick
                  title="Top 10 Destinations For Budget Travelers In 2023"
                  tags={["Budget", "Destination"]}
                  image="/tropical-beach-destination-with-clear-blue-water.jpg"
                />

                <EditorPick
                  title="Exploring The Global Trends In Politics & Their Impact"
                  tags={["Global", "Politics"]}
                  image="/government-building-with-political-symbols.jpg"
                />

                <EditorPick
                  title="10 Things To Know About Your Alaskan Malamute"
                  tags={["Emergency", "Help"]}
                  image="/alaskan-malamute-dog-in-winter-snow-setting.jpg"
                />

                <EditorPick
                  title="The Art of Minimalist Interior Design"
                  tags={["Design", "Home"]}
                  image="/minimalist-modern-interior-design-living-room.jpg"
                />

                <EditorPick
                  title="Cryptocurrency Investment Strategies for Beginners"
                  tags={["Finance", "Crypto"]}
                  image="/cryptocurrency-coins-and-digital-trading-charts.jpg"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
