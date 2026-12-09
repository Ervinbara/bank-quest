import Header from '@/components/Layout/Header'
import SiteFooter from '@/components/Layout/SiteFooter'

// Pages de lecture (légal, support) : le carnet ouvert sur une seule page, texte à 68 caractères.
export default function ReadingPage({ title, updated, children }) {
  return (
    <div className="carnet min-h-screen bg-carnet-deep p-2 font-carnet text-carnet-ink sm:p-5">
      <div className="mx-auto max-w-[1400px] rounded-[20px] bg-carnet-cover pb-3 sm:pb-6">
        <Header />
        <main className="mx-3 rounded-md bg-carnet-page px-6 py-10 sm:mx-6 sm:px-10 lg:mx-10 lg:px-14 lg:py-14">
          <article className="max-w-[44rem]">
            <h1 className="text-balance text-[36px] font-black leading-[1.05] tracking-[-0.015em] sm:text-[46px]">{title}</h1>
            {updated ? <p className="mt-3 text-lg text-carnet-ink-soft">{updated}</p> : null}
            <div className="mt-8 border-t-2 border-carnet-ink pt-8 text-lg leading-relaxed [&>*+*]:mt-6">{children}</div>
          </article>
        </main>
      </div>
      <SiteFooter />
    </div>
  )
}
