import PhotoAlbum from "@/components/birthday/PhotoAlbum";

const serif = "font-[family-name:var(--font-bd-serif)]";

export default function BirthdayPage() {
  return (
    <main>
      <header className="relative overflow-hidden bg-gradient-to-br from-[#7c3aed] via-[#c026d3] to-[#f43f5e] px-4 pb-24 pt-12 text-center text-white sm:pt-16">
        <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-[#fde68a]/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#fb7185]/50 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#fde68a]">Atiya&apos;s Birthday · December 6</p>
          <h1 className={`${serif} mt-3 text-5xl font-semibold leading-[1.02] drop-shadow-sm sm:text-7xl`}>Thank you, family!</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed sm:text-xl">
            Thank you for your love and support, and for celebrating with us, as it was your joy to do so!
          </p>
          <p className="mx-auto mt-3 max-w-xl text-base text-white/90">Download these photos for keepsake, and add the ones you took.</p>
        </div>
      </header>

      <PhotoAlbum />

      <footer className="bg-[#f3e8ff] px-4 py-6 text-center text-xs text-[#6b5a80]">
        A private family page. Anyone with this link can see, save, and add photos, so please share it only with family and friends who were invited.
      </footer>
    </main>
  );
}
