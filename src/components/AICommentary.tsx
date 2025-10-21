interface AICommentaryProps {
  commentary: string;
}

export function AICommentary({ commentary }: AICommentaryProps) {
  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-200">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xl">🤖</span>
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-indigo-900 mb-2 uppercase tracking-wide">
            AI Analysis
          </h3>
          <p className="text-gray-700 leading-relaxed">{commentary}</p>
        </div>
      </div>
    </div>
  );
}
