function BackgroundScene() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-35">
      <div className="absolute -left-24 top-12 h-72 w-72 animate-pulse rounded-full bg-indigo-600/40 blur-3xl" />
      <div className="absolute right-10 top-1/3 h-60 w-60 animate-[pulse_6s_ease-in-out_infinite] rounded-full bg-violet-600/40 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 animate-[pulse_8s_ease-in-out_infinite] rounded-full bg-cyan-500/20 blur-3xl" />
    </div>
  );
}

export default BackgroundScene;
