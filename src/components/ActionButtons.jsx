import { RotateCcw, X, Star, Heart, Zap } from 'lucide-react';

export function ActionButtons({
  onRewind,
  onPass,
  onSuperLike,
  onLike,
  onBoost,
  canRewind
}) {
  return (
    <div className="flex items-center justify-center gap-4 px-4 py-6">
      {/* <button
        onClick={onRewind}
        disabled={!canRewind}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-lg
          ${canRewind
            ? 'bg-yellow-500 hover:bg-yellow-600 hover:scale-110 active:scale-95'
            : 'bg-gray-300 cursor-not-allowed opacity-50'
          }`}
        aria-label="Rewind"
      >
        <RotateCcw className="w-5 h-5 text-white" />
      </button> */}

      <button
        onClick={onPass}
        className="w-16 h-16 rounded-full bg-white border-2 border-red-500 flex items-center justify-center
          hover:bg-red-50 hover:scale-110 active:scale-95 transition-all shadow-lg"
        aria-label="Pass"
      >
        <X className="w-8 h-8 text-red-500" />
      </button>

      <button
        onClick={onSuperLike}
        className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center
          hover:bg-blue-600 hover:scale-110 active:scale-95 transition-all shadow-lg"
        aria-label="Super Like"
      >
        <Star className="w-6 h-6 text-white fill-white" />
      </button>

      <button
        onClick={onLike}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-red-500 flex items-center justify-center
          hover:from-pink-600 hover:to-red-600 hover:scale-110 active:scale-95 transition-all shadow-lg"
        aria-label="Like"
      >
        <Heart className="w-8 h-8 text-white fill-white" />
      </button>

      <button
        onClick={onBoost}
        className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center
          hover:bg-purple-600 hover:scale-110 active:scale-95 transition-all shadow-lg"
        aria-label="Boost"
      >
        <Zap className="w-5 h-5 text-white fill-white" />
      </button>
    </div>
  );
}
