export default function SearchText({ text }: { text: string }) {
  // JSX text keeps markup inert. This is not a URL or HTML sanitizer.
  return <span>{text}</span>;
}
