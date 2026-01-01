export default function HelloLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="bg-white">
        {children}
    </div>
  )
}
