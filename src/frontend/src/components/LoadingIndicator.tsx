export default function LoadingIndicator() {
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-card px-4 py-3 shadow-sm">
      <div className="flex gap-1">
        <div className="h-2 w-2 animate-bounce rounded-full bg-terracotta [animation-delay:-0.3s]" />
        <div className="h-2 w-2 animate-bounce rounded-full bg-amber [animation-delay:-0.15s]" />
        <div className="h-2 w-2 animate-bounce rounded-full bg-sage" />
      </div>
      <span className="text-sm text-muted-foreground">Thinking...</span>
    </div>
  );
}
