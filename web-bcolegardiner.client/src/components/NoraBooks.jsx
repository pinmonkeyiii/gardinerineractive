import { Link, useParams } from "react-router-dom";
import Seo from "./Seo";
import Newsletter from "./Newsletter";
import AmazonAuthorLink from "./AmazonAuthorLink";
import { noraBooks } from "../lib/noraBooks";
import { trackBookStoreClick } from "../lib/analytics";

function BuyLink({ book, placement }) {
    return <a href={book.amazonUrl} target="_blank" rel="noopener noreferrer"
        onClick={() => trackBookStoreClick(book.title, placement, book.amazonUrl)}
        className="inline-flex rounded-lg bg-emerald-800 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-900">Find on Amazon ↗</a>;
}

export function NoraCard({ book, placement }) {
    return <article className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
        <Link to={`/books/nora/${book.slug}`} className="flex h-64 items-center justify-center rounded-xl bg-amber-100 p-3">
            <img src={book.image} alt={`${book.title} illustration`} className="h-full max-w-full rounded-md object-contain shadow-md" loading="lazy" />
        </Link>
        <p className="mt-5 text-sm font-bold uppercase tracking-wide text-emerald-800">{book.availability || "Available now"} · {book.age}</p>
        <h3 className="mt-2 text-2xl font-bold text-slate-950">{book.title}</h3>
        <p className="mt-3 text-slate-700">{book.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link to={`/books/nora/${book.slug}`} className="font-bold text-emerald-800 hover:underline">Explore the book →</Link>
            <BuyLink book={book} placement={placement} />
        </div>
    </article>;
}

export default function NoraBooks() {
    return <>
        <Seo title="Nora’s Picture Books" description="Meet Nora in cozy illustrated stories about kindness, family and childhood wonder, by B. Cole Gardiner." path="/books/nora" image={noraBooks[0].image} />
        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
            <Link to="/books" className="font-semibold text-emerald-800 hover:underline">← All books</Link>
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-10">
                <p className="text-sm font-bold uppercase tracking-widest text-emerald-800">Children’s picture books · Ages 4–7</p>
                <h1 className="mt-3 text-4xl font-black text-slate-950 sm:text-5xl">Meet Nora</h1>
                <p className="mt-4 max-w-3xl text-lg text-slate-700">Little adventures, big hearts. Discover warm illustrated stories about kindness, family traditions and the wonder of everyday life.</p>
            </div>
            <h2 className="mt-10 text-2xl font-bold">Explore Nora’s books</h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">{noraBooks.map(book => <NoraCard key={book.slug} book={book} placement="nora_series" />)}</div>
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><Newsletter context="nora_series" /></div>
        </section>
    </>;
}

export function NoraBookDetail() {
    const { slug } = useParams();
    const book = noraBooks.find(item => item.slug === slug);
    if (!book) return <section className="mx-auto max-w-3xl px-4 py-12"><Seo title="Book not found" description="Explore Nora’s picture books." path="/books/nora" /><h1 className="text-3xl font-bold">Book not found</h1><Link to="/books/nora" className="mt-4 inline-block text-emerald-800 underline">Explore Nora’s books</Link></section>;
    const path = `/books/nora/${book.slug}`;
    return <>
        <Seo title={book.title} description={book.description} path={path} image={book.image} jsonLd={{ "@context": "https://schema.org", "@type": "Book", name: book.title, author: { "@type": "Person", name: "B. Cole Gardiner" }, inLanguage: "en", url: `https://gardinerinteractive.com${path}`, image: `https://gardinerinteractive.com${book.image}` }} />
        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
            <Link to="/books/nora" className="font-semibold text-emerald-800 hover:underline">← Nora’s picture books</Link>
            <div className="mt-6 grid items-center gap-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 md:grid-cols-2 sm:p-10">
                <img src={book.image} alt={`${book.title} illustration`} className="mx-auto max-h-[520px] w-full rounded-lg object-contain" />
                <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-emerald-800">{book.availability || "Available now"} · {book.age}</p>
                    <h1 className="mt-3 text-4xl font-black text-slate-950">{book.title}</h1>
                    <p className="mt-3 font-semibold text-slate-700">By B. Cole Gardiner</p>
                    {book.fullDescription ? <>
                        <p className="mt-5 text-lg font-semibold text-slate-900">{book.headline}</p>
                        {book.fullDescription.map((paragraph, index) => <p key={index} className="mt-4 text-slate-700">{paragraph}</p>)}
                    </> : <>
                        <p className="mt-5 text-lg text-slate-700">{book.description}</p>
                        <p className="mt-4 text-slate-700">A cozy read-aloud for families to share during the holidays.</p>
                    </>}
                    <div className="mt-6 flex flex-wrap items-center gap-4"><BuyLink book={book} placement="nora_book_detail" /><AmazonAuthorLink placement="nora_book_detail" className="font-bold text-emerald-800 hover:underline" /></div>
                </div>
            </div>
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><Newsletter context="nora_book_detail" /></div>
        </section>
    </>;
}
