const EmptyState = ({ title = "No data found", message }) => {
  return (
    <div className="w-full py-12 text-center bg-roseSoft rounded-2xl border border-pink-100">
      <h3 className="font-semibold text-lg text-textDark">{title}</h3>
      {message && <p className="text-gray-500 text-sm mt-2">{message}</p>}
    </div>
  );
};

export default EmptyState;