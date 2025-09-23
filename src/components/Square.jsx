export default function Square({ value, onSquareClick }) {
  return (
    <button
      className="bg-white border border-gray-400 w-24 h-22 m-1 rounded-sm text-4xl font-semibold hover:bg-blue-100"
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}
