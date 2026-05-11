import backdropImg from "@assets/1000_F_504683400_zT9EKqg5bVOPTOk500a710SKaSKvyOqW_1778226447276.jpg";

export default function PageBackdrop() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <img
        src={backdropImg}
        alt=""
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/78" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />
    </div>
  );
}
