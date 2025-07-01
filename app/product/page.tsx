import type { Metadata } from "next"
import { ProductHero } from "@/components/product/product-hero"
import { ProductsGrid } from "@/components/product/product-grid"
import { CTASection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
    title: "Products - WorkHire.io & Quicky.digital",
    description:
        "Discover our flagship products: WorkHire.io for recruitment solutions and Quicky.digital for rapid digital transformation.",
    openGraph: {
        title: "Products - WorkHire.io & Quicky.digital | PulseCrafts",
        description: "Our flagship products for recruitment and digital transformation.",
        images: ["/og-products.jpg"],
    },
}

export default function ProductPage() {
    return (
        <div className="min-h-screen">
            <main>
                <ProductHero />
                <ProductsGrid />
                <CTASection />
            </main>
        </div>
    )
}
