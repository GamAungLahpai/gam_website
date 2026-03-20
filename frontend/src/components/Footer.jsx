export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <div>
          © {new Date().getFullYear()} Gam
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <a
            className="text-slate-300 no-underline hover:text-white"
            href="mailto:gamt@metropolia.fi"
          >
            gamt@metropolia.fi
          </a>
          <a
            className="text-slate-300 no-underline hover:text-white"
            href="https://github.com/GamAungLahpai"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-slate-300 no-underline hover:text-white"
            href="https://www.linkedin.com/in/twe-he-gam-aung-57a380254/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="text-slate-300 no-underline hover:text-white"
            href="#home"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
