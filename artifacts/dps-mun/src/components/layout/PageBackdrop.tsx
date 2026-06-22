import backdropImg from "@assets/1000_F_504683400_zT9EKqg5bVOPTOk500a710SKaSKvyOqW_1778226447276.jpg";

export default function PageBackdrop() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none" aria-hidden="true">
      <img
        src={backdropImg}
        alt=""
        className="w-full h-full object-cover object-center brightness-[0.55] saturate-[1.15]"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/55" />
      <div
        className="absolute inset-0 opacity-20 mix-blend-soft-light"
        style={{ background: "radial-gradient(ellipse at 60% 30%, hsl(var(--primary)) 0%, transparent 65%)" }}
      />
    </div>
  );
}
