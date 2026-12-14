export function DevOpsIcon({
  id,
  className = "size-7",
  color,
}: {
  id: string;
  className?: string;
  color?: string;
}) {
  const style = color ? { color } : undefined;
  switch (id) {
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor" aria-hidden>
          <path d="M13.98 11.08h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19h-2.12a.19.19 0 0 0-.19.19v1.88c0 .1.09.19.19.19m-2.95-5.43h2.12a.19.19 0 0 0 .19-.19V3.56a.19.19 0 0 0-.19-.19h-2.12a.19.19 0 0 0-.19.19v1.9c0 .1.08.19.19.19m0 2.71h2.12a.19.19 0 0 0 .19-.19V6.29a.19.19 0 0 0-.19-.19h-2.12a.19.19 0 0 0-.19.19v1.88c0 .11.08.19.19.19m-2.93 0h2.12a.19.19 0 0 0 .19-.19V6.29a.19.19 0 0 0-.19-.19H8.1a.19.19 0 0 0-.19.19v1.88c0 .11.08.19.19.19m-2.96 0h2.12a.19.19 0 0 0 .19-.19V6.29a.19.19 0 0 0-.19-.19H5.14a.19.19 0 0 0-.19.19v1.88c0 .11.09.19.19.19m5.89 2.72h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19h-2.12a.19.19 0 0 0-.19.19v1.88c0 .1.08.19.19.19m-2.93 0h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19H8.1a.19.19 0 0 0-.19.19v1.88c0 .1.08.19.19.19m-2.96 0h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19H5.14a.19.19 0 0 0-.19.19v1.88c0 .1.09.19.19.19m-2.92 0h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19H2.22a.19.19 0 0 0-.19.19v1.88c0 .1.09.19.19.19m19.55-.86c-.5-.34-1.64-.46-2.51-.29-.11-.88-.61-1.65-1.48-2.32l-.5-.34-.34.5c-.41.61-.54 1.62-.25 2.41.12.31.32.63.61.91-.62.35-1.65.43-1.99.43H.63l-.07.47c-.18 1.13-.11 2.27.22 3.39.67 2.02 2.02 3.55 3.99 4.44 1.38.62 2.86.88 4.41.88 4.41 0 8.15-1.96 10.18-6.43.84.08 2.49.12 3.36-1.56.08-.13.25-.49.33-.67l-.28-.21z" />
        </svg>
      );
    case "kubernetes":
      return (
        <svg viewBox="0 0 24 24" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <polygon points="12 2 20.5 6.9 20.5 17.1 12 22 3.5 17.1 3.5 6.9" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
          <path d="M12 2v7M12 15v7M3.5 6.9l6 3.5M14.5 13.6l6 3.5M20.5 6.9l-6 3.5M9.5 13.6l-6 3.5" />
        </svg>
      );
    case "terraform":
      return (
        <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor" aria-hidden>
          <path d="M1.44 3.5v6.4l5.54 3.2V6.7L1.44 3.5zm6.56 3.8v6.4l5.54 3.2V10.5L8 7.3zm6.56 3.2v6.4l5.54-3.2V7.3l-5.54 3.2zm-6.56 7v6.4l5.54 3.2v-6.4L8 17.5z" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M6.5 15h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.7 5.6 4.2 4.2 0 0 0 6.5 15Z" />
          <path d="M4 18.5c4.5 2.5 11.5 2.5 16 0" />
          <path d="m18 17.5 2.2.8-.6 2.2" />
        </svg>
      );
    case "cicd":
      return (
        <svg viewBox="0 0 24 24" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="6" cy="6" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="12" cy="18" r="3" />
          <path d="M9 6h6M7.5 8.6l3 6.8M16.5 8.6l-3 6.8" />
        </svg>
      );
    case "prometheus":
      return (
        <svg viewBox="0 0 24 24" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6c1.8 2 2.5 3.8 2.5 5.2a2.5 2.5 0 0 1-5 0C9.5 9.8 10.2 8 12 6Z" fill="currentColor" />
          <path d="M8 16.5h8M9.5 19h5" />
        </svg>
      );
    default:
      return null;
  }
}
