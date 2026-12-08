import re

with open('src/app/page.tsx', 'r') as f:
    content = f.read()

# Add Image import if not present
if 'import Image from "next/image";' not in content:
    content = content.replace('import Link from "next/link";', 'import Link from "next/link";\nimport Image from "next/image";')

# 1. Hero Section Modification
hero_target = """            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DCE4EE] bg-[#0F1E33] p-6 text-white shadow-xl sm:p-8">"""

hero_replacement = """            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-video border border-[#DCE4EE]">
                <Image src="/images/hero.png" alt="Zespół specjalistów" fill className="object-cover" priority />
              </div>
              <div className="rounded-2xl border border-[#DCE4EE] bg-[#0F1E33] p-6 text-white shadow-xl sm:p-8">"""
content = content.replace(hero_target, hero_replacement)

# 2. Sectors Section Modification
sectors_target = """          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((sector) => (
              <div
                key={sector.title}
                className="rounded-2xl border border-[#DCE4EE] bg-white p-6"
              >
                <Factory className="h-6 w-6 text-[#C2410C]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-[#0F1E33]">{sector.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{sector.description}</p>
              </div>
            ))}
          </div>"""

sectors_replacement = """          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((sector) => {
              const imageSrc =
                sector.title === "Produkcja przemysłowa" ? "/images/production.png" :
                sector.title === "Budownictwo i montaże" ? "/images/construction.png" :
                sector.title === "Logistyka i magazyny" ? "/images/logistics.png" :
                "/images/production.png";

              return (
              <div
                key={sector.title}
                className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white flex flex-col"
              >
                <div className="relative h-48 w-full">
                  <Image src={imageSrc} alt={sector.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" />
                </div>
                <div className="p-6 flex-1">
                  <Factory className="h-6 w-6 text-[#C2410C]" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold text-[#0F1E33]">{sector.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{sector.description}</p>
                </div>
              </div>
            )})}
          </div>"""
content = content.replace(sectors_target, sectors_replacement)

# 3. Process Section Modification
process_target = """            <div className="lg:col-span-5">
              <div className="h-full rounded-2xl border border-[#DCE4EE] bg-[#F7F9FC] p-6 sm:p-8">"""

process_replacement = """            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative overflow-hidden rounded-2xl shadow-sm aspect-video border border-[#DCE4EE]">
                <Image src="/images/legal_support.png" alt="Obsługa formalno-prawna" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
              <div className="flex-1 rounded-2xl border border-[#DCE4EE] bg-[#F7F9FC] p-6 sm:p-8">"""
content = content.replace(process_target, process_replacement)

with open('src/app/page.tsx', 'w') as f:
    f.write(content)
