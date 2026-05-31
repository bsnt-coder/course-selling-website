import { FiPlay } from "react-icons/fi";

export default function VideoPlayer({ thumbnail, title }) {
  return (
    <div className="group relative aspect-video w-full overflow-hidden rounded-xl bg-black">
      <img
        src={thumbnail}
        alt={title}
        className="h-full w-full object-cover opacity-90 transition group-hover:opacity-70"
      />
      <button
        className="absolute inset-0 grid place-items-center"
        aria-label="Play preview"
      >
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-brand-700 shadow-lg transition group-hover:scale-110">
          <FiPlay className="ml-1 text-2xl" />
        </span>
      </button>
      <div className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-white">
        Preview
      </div>
    </div>
  );
}
