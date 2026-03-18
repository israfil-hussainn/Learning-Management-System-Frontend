function DescriptionPage({ children }) {
  // Kept as a lightweight wrapper so pages can render per-course content.
  // Static same-for-all content was removed.
  return <>{children}</>;
}

export default DescriptionPage;