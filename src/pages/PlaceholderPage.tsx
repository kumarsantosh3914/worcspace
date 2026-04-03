const PlaceholderPage = ({ title }: { title: string }) => {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">This section is coming soon.</p>
    </div>
  );
};

export default PlaceholderPage;
